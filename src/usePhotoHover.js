import { useCallback, useEffect, useRef, useState } from 'react';

const hoverDelay = 420;

export function usePhotoHover(onOpen) {
  const [preview, setPreview] = useState(null);
  const pending = useRef(null);
  const panel = useRef(null);

  const cancel = useCallback(() => {
    clearTimeout(pending.current?.timer);
    pending.current = null;
  }, []);

  const dismiss = useCallback(() => {
    cancel();
    setPreview(null);
  }, [cancel]);

  function onPointerMove(event) {
    if (preview || event.pointerType !== 'mouse' || event.buttons) return;
    const trigger = event.target.closest('[data-photo-preview]');
    if (!trigger || trigger.closest('[data-dragging], [data-wheeling]')) {
      cancel();
      return;
    }

    const x = event.clientX;
    const y = event.clientY;
    const last = pending.current;
    if (last?.trigger === trigger && Math.hypot(x - last.x, y - last.y) < 6) return;
    cancel();
    const timer = setTimeout(() => {
      pending.current = null;
      if (!trigger.matches(':hover')) return;
      onOpen();
      setPreview({ id: trigger.dataset.photoPreview, trigger });
    }, hoverDelay);
    pending.current = { trigger, timer, x, y };
  }

  useEffect(() => {
    window.addEventListener('scroll', dismiss, true);
    window.addEventListener('wheel', dismiss, { passive: true });
    window.addEventListener('blur', dismiss);
    return () => {
      cancel();
      window.removeEventListener('scroll', dismiss, true);
      window.removeEventListener('wheel', dismiss);
      window.removeEventListener('blur', dismiss);
    };
  }, [cancel, dismiss]);

  useEffect(() => {
    if (!preview) return;
    let entered = panel.current.matches(':hover');
    let exit;

    function track(event) {
      if (panel.current.contains(event.target)) entered = true;
      if (panel.current.contains(event.target) || (!entered && preview.trigger.contains(event.target))) {
        clearTimeout(exit);
        exit = undefined;
      } else {
        // Give the pointer time to travel from the thumbnail to the centered preview.
        exit ??= setTimeout(dismiss, entered ? 120 : 360);
      }
    }

    function leaveWindow(event) {
      if (!event.relatedTarget) dismiss();
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') dismiss();
    }

    window.addEventListener('pointermove', track);
    window.addEventListener('pointerout', leaveWindow);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(exit);
      window.removeEventListener('pointermove', track);
      window.removeEventListener('pointerout', leaveWindow);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dismiss, preview]);

  return { preview, panel, onPointerMove, cancel, dismiss };
}
