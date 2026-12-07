import React, { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function slideOffset(rail, index) {
  const slide = rail.children[index];
  return slide.offsetLeft + (slide.offsetWidth - rail.clientWidth) / 2;
}

function centeredIndex(rail, position = rail.scrollLeft) {
  let nearest = 0;
  let smallest = Infinity;
  for (let index = 0; index < rail.children.length; index++) {
    const distance = Math.abs(position - slideOffset(rail, index));
    if (distance < smallest) {
      nearest = index;
      smallest = distance;
    }
  }
  return nearest;
}

export function GalleryRail({ sequence, activeIndex, controls, onCenterChange, pause, openPhoto, renderImage }) {
  const count = sequence.length;
  const railRef = useRef(null);
  const initialIndex = useRef(count + activeIndex);
  const targetIndex = useRef(null);
  const drag = useRef(null);
  const scrollShift = useRef(0);
  const suppressClick = useRef(false);
  const stopWheel = useRef(null);

  const recenter = useCallback((rail, index) => {
    const original = count + index % count;
    if (original === index) return 0;
    const previous = rail.scrollLeft;
    const shift = slideOffset(rail, original) - slideOffset(rail, index);
    rail.scrollTo({ left: previous + shift, behavior: 'instant' });
    const appliedShift = rail.scrollLeft - previous;
    // Exclude the jump between identical copies from the measured velocity.
    scrollShift.current += appliedShift;
    return appliedShift;
  }, [count]);

  const keepEdgesOffscreen = useCallback((rail) => {
    const position = rail.scrollLeft;
    const halfWidth = rail.clientWidth / 2;
    if (position < halfWidth || position > rail.scrollWidth - rail.clientWidth - halfWidth) {
      return recenter(rail, centeredIndex(rail));
    }
    return 0;
  }, [recenter]);

  function moveToPosition(index) {
    const rail = railRef.current;
    stopWheel.current?.();
    const destination = Math.max(0, Math.min(rail.children.length - 1, index));
    const left = slideOffset(rail, destination);
    if (Math.abs(rail.scrollLeft - left) < 1) {
      targetIndex.current = null;
      recenter(rail, destination);
      onCenterChange(destination % count);
      return;
    }

    targetIndex.current = destination;
    const focusedSlide = document.activeElement?.closest('.show-slide');
    if (focusedSlide?.parentElement === rail && focusedSlide !== rail.children[destination]) {
      rail.focus({ preventScroll: true });
    }
    rail.scrollTo({ left, behavior: matchMedia(reducedMotionQuery).matches ? 'instant' : 'smooth' });
  }

  function moveBy(step) {
    const current = targetIndex.current ?? centeredIndex(railRef.current);
    moveToPosition(current + step);
  }

  function moveTo(index) {
    const current = centeredIndex(railRef.current);
    moveToPosition(current - current % count + index);
  }

  useImperativeHandle(controls, () => ({ moveTo, moveBy, moveToPosition }));

  useLayoutEffect(() => {
    const rail = railRef.current;
    rail.scrollLeft = slideOffset(rail, initialIndex.current);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    const reducedMotion = matchMedia(reducedMotionQuery);
    const hasScrollEnd = 'onscrollend' in rail;
    let settleTimer;
    let frame = 0;
    let priorPosition = rail.scrollLeft - scrollShift.current;
    let priorTime = 0;
    let angle = 0;

    function animate(time) {
      const position = rail.scrollLeft - scrollShift.current;
      const elapsed = priorTime ? Math.max(time - priorTime, 8) : 16;
      const displacement = position - priorPosition;
      const target = Math.max(-8, Math.min(8, displacement / elapsed * -4.5));
      angle += (target - angle) * (1 - Math.exp(-elapsed / 80));
      priorPosition = position;
      priorTime = time;
      if (Math.abs(angle) < .04 && displacement === 0) angle = 0;
      rail.style.setProperty('--show-skew', `${angle.toFixed(2)}deg`);
      rail.style.setProperty('--show-stretch', (1 + Math.abs(angle) * .004).toFixed(4));
      frame = angle || displacement ? requestAnimationFrame(animate) : 0;
    }

    function finishScroll() {
      if (rail.hasAttribute('data-dragging') || rail.hasAttribute('data-wheeling')) return;
      targetIndex.current = null;
      const index = centeredIndex(rail);
      recenter(rail, index);
      onCenterChange(index % count);
    }

    function onScroll() {
      if (targetIndex.current === null && !rail.hasAttribute('data-dragging') && !rail.hasAttribute('data-wheeling')) {
        keepEdgesOffscreen(rail);
      }
      onCenterChange(centeredIndex(rail) % count);
      if (!hasScrollEnd) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(finishScroll, 160);
      }
      if (!frame && !reducedMotion.matches) {
        priorTime = 0;
        frame = requestAnimationFrame(animate);
      }
    }

    function onMotionChange() {
      cancelAnimationFrame(frame);
      frame = 0;
      angle = 0;
      priorPosition = rail.scrollLeft - scrollShift.current;
      rail.style.removeProperty('--show-skew');
      rail.style.removeProperty('--show-stretch');
    }

    rail.addEventListener('scroll', onScroll, { passive: true });
    rail.addEventListener('scrollend', finishScroll);
    reducedMotion.addEventListener('change', onMotionChange);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
      rail.removeEventListener('scroll', onScroll);
      rail.removeEventListener('scrollend', finishScroll);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, [count, keepEdgesOffscreen, onCenterChange, recenter]);

  useEffect(() => {
    const rail = railRef.current;
    let gesture = null;
    let timer;
    let frame;
    function stop() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      gesture = null;
      delete rail.dataset.wheeling;
    }
    stopWheel.current = stop;

    function scrollWheel(left) {
      rail.scrollLeft = left;
      const shift = keepEdgesOffscreen(rail);
      if (shift) {
        const cycle = shift > 0 ? count : -count;
        gesture.start += cycle;
        gesture.origin += shift;
        gesture.destination += shift;
      }
    }

    function follow(time) {
      const elapsed = Math.min(64, time - gesture.time);
      gesture.time = time;
      const distance = gesture.destination - rail.scrollLeft;
      scrollWheel(rail.scrollLeft + distance * (1 - Math.exp(-elapsed / 38)));
      frame = Math.abs(distance) > 1 ? requestAnimationFrame(follow) : 0;
    }
    function settle() {
      const { start, destination, origin } = gesture;
      let next = centeredIndex(rail, destination);
      if (next === start && Math.abs(destination - origin) >= 36) {
        next += Math.sign(destination - origin);
      }
      controls.current.moveToPosition(next);
    }
    function onWheel(event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      pause();
      // Horizontal trackpad gestures keep the browser's native momentum.
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
        stop();
        targetIndex.current = null;
        return;
      }
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1;
      const max = rail.scrollWidth - rail.clientWidth;
      const origin = gesture?.destination ?? rail.scrollLeft;
      const destination = Math.max(0, Math.min(max, origin + event.deltaY * unit));
      if (Math.abs(destination - origin) < .5) return;
      event.preventDefault();
      if (!gesture) {
        rail.dataset.wheeling = '';
        targetIndex.current = null;
        gesture = { start: centeredIndex(rail), origin, time: performance.now() };
      }
      gesture.destination = destination;
      if (matchMedia(reducedMotionQuery).matches) {
        scrollWheel(destination);
      } else if (!frame) {
        gesture.time = performance.now();
        frame = requestAnimationFrame(follow);
      }
      clearTimeout(timer);
      timer = setTimeout(settle, 120);
    }
    rail.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stop();
      stopWheel.current = null;
      rail.removeEventListener('wheel', onWheel);
    };
  }, [controls, count, keepEdgesOffscreen, pause]);

  function startDrag(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    pause();
    targetIndex.current = null;
    stopWheel.current?.();
    suppressClick.current = false;
    if (event.pointerType === 'mouse') {
      drag.current = { id: event.pointerId, startX: event.clientX, startScroll: event.currentTarget.scrollLeft, active: false };
    }
  }

  function dragRail(event) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const distance = event.clientX - state.startX;
    if (!state.active && Math.abs(distance) < 6) return;
    const rail = event.currentTarget;
    if (!state.active) {
      state.active = true;
      suppressClick.current = true;
      rail.setPointerCapture(event.pointerId);
      rail.dataset.dragging = '';
    }
    rail.scrollLeft = state.startScroll - distance;
    state.startScroll += keepEdgesOffscreen(rail);
  }

  function finishDrag(event) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (!state.active) return;
    const rail = event.currentTarget;
    const index = centeredIndex(rail);
    delete rail.dataset.dragging;
    moveToPosition(index);
  }

  return (
    <div ref={railRef} className="show-rail" tabIndex={0} role="group"
      style={{
        '--first-ratio': sequence[0].photo.width / sequence[0].photo.height,
        '--last-ratio': sequence.at(-1).photo.width / sequence.at(-1).photo.height,
      }}
      aria-label="Pas zdjęć" aria-describedby="show-hint"
      onPointerDown={startDrag} onPointerMove={dragRail}
      onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
      onPointerLeave={() => { if (!drag.current?.active) drag.current = null; }}
      onClickCapture={(event) => {
        if (suppressClick.current && event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
        }
        suppressClick.current = false;
      }}>
      {[...sequence, ...sequence, ...sequence].map(({ photo, groupIndex }, index) => {
        const logicalIndex = index % count;
        const original = index === count + logicalIndex;
        const active = logicalIndex === activeIndex;
        const distance = Math.abs(logicalIndex - activeIndex);
        return (
          <button type="button" className="show-slide" key={index}
            tabIndex={active && original ? 0 : -1} aria-current={active && original || undefined}
            aria-hidden={original ? undefined : true} data-active={active ? '' : undefined}
            aria-haspopup={active && original ? 'dialog' : undefined}
            data-photo-preview={photo.id}
            aria-label={`${active ? 'Otwórz' : 'Pokaż'} zdjęcie „${photo.title}”`}
            style={{ '--photo-ratio': photo.width / photo.height }}
            onMouseDown={(event) => { if (!active || !original) event.preventDefault(); }}
            onClick={() => {
              if (active) {
                const rail = railRef.current;
                recenter(rail, index);
                openPhoto(groupIndex, photo.id, rail.children[count + logicalIndex]);
              } else {
                pause();
                moveToPosition(index);
              }
            }}>
            {renderImage(photo, Math.min(distance, count - distance) <= 1 ? 'eager' : 'lazy')}
          </button>
        );
      })}
    </div>
  );
}
