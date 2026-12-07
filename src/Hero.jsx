import React from 'react';
import small from './media/gdzies-na-skraju-480.webp';
import medium from './media/gdzies-na-skraju-800.webp';
import large from './media/gdzies-na-skraju-1200.webp';
import extraLarge from './media/gdzies-na-skraju-1800.webp';
import jpeg from './media/gdzies-na-skraju-800.jpg';

const sizes = '(min-width: 760px) min(49vw, 61svh, 600px), min(calc(100vw - 40px), 46svh)';

function GalleryLink({ className }) {
  return (
    <a className={'gallery-link ' + className} href="#fotografie">
      Zobacz fotografie <span aria-hidden="true">↓</span>
    </a>
  );
}

export function Hero() {
  return (
    <section className="hero mx-auto grid items-center" aria-labelledby="tytul">
      <div className="hero-copy">
        <h1 id="tytul">Granica <span>lasu</span></h1>
        <p className="author">Filip Sykala</p>
        <p className="intro">Fotografie z miejsc, w których las spotyka codzienny krajobraz.</p>
        <GalleryLink className="desktop-link" />
      </div>
      <figure className="opening-photo">
        <picture>
          <source type="image/webp" srcSet={small + ' 480w, ' + medium + ' 800w, ' + large + ' 1200w, ' + extraLarge + ' 1800w'} sizes={sizes} />
          <img src={jpeg} width="2160" height="2880" fetchPriority="high"
            alt="Wysokie sosny przy drodze. Po prawej słońce przebija się przez mgłę nad skrajem lasu." />
        </picture>
        <figcaption>Gdzieś na skraju</figcaption>
      </figure>
      <GalleryLink className="mobile-link" />
    </section>
  );
}
