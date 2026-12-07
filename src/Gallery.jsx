import React, { useCallback, useEffect, useRef, useState } from 'react';
import { photoGroups } from './galleryPhotos';
import { GalleryRail } from './GalleryRail';
import { usePhotoHover } from './usePhotoHover';
import './gallery.css';

const sequence = photoGroups.flatMap((group, groupIndex) =>
  group.rows.flat().map((photo) => ({ photo, groupIndex })),
);
const slideInterval = 5000;

function PhotoImage({ photo, sizes, loading }) {
  return (
    <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} draggable={false}
      height={photo.height} alt={photo.alt} loading={loading} decoding="async" />
  );
}

function PhotoStudy({ photo, captionId, panelRef, onClick, children }) {
  return (
    <figure className="photo-study" ref={panelRef} onClick={onClick}
      style={{ '--photo-ratio': photo.width / photo.height }}>
      <PhotoImage photo={photo}
        sizes={`(max-width: 759px) min(calc(100vw - 32px), ${78 * photo.width / photo.height}dvh), min(92vw, ${86 * photo.width / photo.height}dvh)`} />
      <figcaption className="photo-study-caption" aria-live={captionId ? 'polite' : undefined}>
        <h3 id={captionId}>{photo.title}</h3>
        <p>{photo.description}</p>
        {children}
      </figcaption>
    </figure>
  );
}

function StepButton({ label, arrow, shortcut, unavailable, onClick, iconOnly = false, arrowAfter = false }) {
  return (
    <button className="photo-control photo-step" type="button" aria-disabled={unavailable}
      aria-keyshortcuts={shortcut} aria-label={iconOnly ? label : undefined} onClick={onClick}>
      {!iconOnly && arrowAfter && label}
      <span aria-hidden="true">{arrow}</span>
      {!iconOnly && !arrowAfter && label}
    </button>
  );
}

function PhotoGrid({ openPhoto }) {
  return photoGroups.map((group, groupIndex) => (
    <section className="photo-group" key={group.id} aria-labelledby={group.id}>
      <h3 id={group.id}>{group.title}</h3>
      {group.rows.map((row, rowIndex) => {
        const matchHeight = group.id === 'las-i-obrzeza' && rowIndex === 0;
        const defaultSize = row.length === 2 ? 'min(48vw, 580px)' : 'min(31vw, 380px)';
        const desktopSizes = matchHeight ? ['min(57vw, 730px)', 'min(32vw, 411px)'] : [];
        return (
          <div className="photo-row" data-columns={row.length} data-match-height={matchHeight || undefined} key={row[0].id}>
            {row.map((photo, index) => (
              <figure className="gallery-print" key={photo.id}>
                <button type="button" aria-haspopup="dialog" aria-label={`Otwórz zdjęcie „${photo.title}”`}
                  data-photo-preview={photo.id}
                  onClick={(event) => openPhoto(groupIndex, photo.id, event.currentTarget)}>
                  <PhotoImage photo={photo} loading="lazy"
                    sizes={`(min-width: 760px) ${desktopSizes[index] ?? defaultSize}, 92vw`} />
                </button>
                <figcaption>{photo.title}</figcaption>
              </figure>
            ))}
          </div>
        );
      })}
    </section>
  ));
}

export function Gallery() {
  const [mode, setMode] = useState('grid');
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [detail, setDetail] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const railControls = useRef(null);
  const pause = useCallback(() => setPlaying(false), []);
  const hover = usePhotoHover(pause);
  const { photo, groupIndex } = sequence[slide];
  const hoveredPhoto = hover.preview && sequence.find(({ photo }) => photo.id === hover.preview.id);
  const detailPhotos = detail ? photoGroups[detail.groupIndex].rows.flat() : [];
  const detailPhoto = detailPhotos[detail?.position];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) railControls.current?.moveBy(1);
    }, slideInterval);
    return () => window.clearInterval(timer);
  }, [playing]);

  function chooseMode(nextMode) {
    hover.dismiss();
    setPlaying(false);
    setMode(nextMode);
  }

  function stepSlide(direction) {
    pause();
    railControls.current.moveBy(direction);
  }

  function stepGroup(direction) {
    const first = sequence.findIndex((entry) => entry.groupIndex === groupIndex + direction);
    if (first < 0) return;
    pause();
    railControls.current.moveTo(first);
  }

  function stepDetail(direction) {
    setDetail((current) => {
      const position = current.position + direction;
      return position >= 0 && position < detailPhotos.length ? { ...current, position } : current;
    });
  }

  function openPhoto(index, id, trigger) {
    const position = photoGroups[index].rows.flat().findIndex((entry) => entry.id === id);
    hover.dismiss();
    opener.current = trigger.tabIndex < 0 ? trigger.closest('.show-rail') ?? trigger : trigger;
    setPlaying(false);
    setDetail({ groupIndex: index, position });
    dialog.current.showModal();
  }

  function closePhoto() {
    setDetail(null);
    opener.current?.focus({ preventScroll: true });
  }

  function onGalleryKeyDown(event) {
    if (dialog.current.open) return;
    hover.dismiss();
    if (mode !== 'show' || event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case 'ArrowLeft': stepSlide(-1); break;
      case 'ArrowRight': stepSlide(1); break;
      case 'ArrowUp': stepGroup(-1); break;
      case 'ArrowDown': stepGroup(1); break;
      default: return;
    }
    event.preventDefault();
  }

  function onDialogKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      stepDetail(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <section className="gallery-start" aria-labelledby="fotografie" onKeyDown={onGalleryKeyDown}
      onPointerMove={hover.onPointerMove} onPointerLeave={hover.cancel} onPointerDownCapture={hover.cancel}>
      <header className="gallery-heading">
        <h2 id="fotografie" tabIndex="-1">Fotografie</h2>
        <div className="gallery-modes" role="group" aria-label="Tryb galerii">
          <button type="button" className="photo-control" aria-pressed={mode === 'grid'}
            onClick={() => chooseMode('grid')}>Przegląd</button>
          <button type="button" className="photo-control" aria-pressed={mode === 'show'}
            onClick={() => chooseMode('show')}>Pokaz zdjęć</button>
        </div>
      </header>

      {mode === 'grid' ? <PhotoGrid openPhoto={openPhoto} /> : (
        <div className="gallery-show" aria-label="Pokaz zdjęć">
          <figure>
            <GalleryRail sequence={sequence} activeIndex={slide} controls={railControls}
              onCenterChange={setSlide} pause={pause} openPhoto={openPhoto}
              renderImage={(entry, loading) => <PhotoImage photo={entry} loading={loading}
                sizes="(min-width: 760px) min(62vw, 780px), 76vw" />} />
            <figcaption className="show-caption" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
              <span className="show-title">{photo.title}</span>
              <span>{photoGroups[groupIndex].title} <span aria-hidden="true">·</span> {slide + 1} / {sequence.length}</span>
            </figcaption>
          </figure>
          <p className="show-hint" id="show-hint">Przeciągnij, przewiń lub użyj strzałek</p>
          <div className="show-controls">
            <div className="photo-steps" role="group" aria-label="Zdjęcia">
              <StepButton label="Poprzednie zdjęcie" arrow="←" shortcut="ArrowLeft"
                onClick={() => stepSlide(-1)} iconOnly />
              <StepButton label="Następne zdjęcie" arrow="→" shortcut="ArrowRight"
                onClick={() => stepSlide(1)} iconOnly />
            </div>
            <div className="photo-steps" role="group" aria-label="Grupy zdjęć">
              <StepButton label="Poprzednia grupa" arrow="↑" shortcut="ArrowUp"
                unavailable={groupIndex === 0} onClick={() => stepGroup(-1)} iconOnly />
              <StepButton label="Następna grupa" arrow="↓" shortcut="ArrowDown"
                unavailable={groupIndex === photoGroups.length - 1} onClick={() => stepGroup(1)} iconOnly />
            </div>
            <button type="button" className="photo-control show-play"
              onClick={() => setPlaying((active) => !active)}>
              <span aria-hidden="true">{playing ? 'Ⅱ' : '▷'}</span> {playing ? 'Wstrzymaj' : 'Odtwórz'}
            </button>
          </div>
        </div>
      )}

      {hoveredPhoto && (
        <div className="photo-preview" aria-hidden="true">
          <PhotoStudy photo={hoveredPhoto.photo} panelRef={hover.panel}
            onClick={() => openPhoto(hoveredPhoto.groupIndex, hoveredPhoto.photo.id, hover.preview.trigger)} />
        </div>
      )}

      <dialog className="photo-dialog" ref={dialog} onClose={closePhoto}
        onKeyDown={onDialogKeyDown} aria-labelledby="photo-dialog-title">
        <div className="photo-dialog-bar">
          <p>{detail && photoGroups[detail.groupIndex].title}</p>
          <button className="photo-control" type="button" autoFocus onClick={() => dialog.current.close()}>
            Zamknij <span aria-hidden="true">×</span>
          </button>
        </div>
        {detailPhoto && (
          <PhotoStudy photo={detailPhoto} captionId="photo-dialog-title">
            <div className="photo-dialog-nav">
              <p className="photo-position">{detail.position + 1} / {detailPhotos.length}</p>
              <div className="photo-steps" role="group" aria-label="Zdjęcia w grupie">
                <StepButton label="Poprzednie" arrow="←" shortcut="ArrowLeft"
                  unavailable={detail.position === 0} onClick={() => stepDetail(-1)} />
                <StepButton label="Następne" arrow="→" shortcut="ArrowRight" arrowAfter
                  unavailable={detail.position === detailPhotos.length - 1} onClick={() => stepDetail(1)} />
              </div>
            </div>
          </PhotoStudy>
        )}
      </dialog>
    </section>
  );
}
