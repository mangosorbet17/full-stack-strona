import React from 'react';
import { PhotoImage } from './PhotoImage';
import { photoGroups } from './galleryPhotos';
import './photo-stories.css';

const photosById = new Map(photoGroups.flatMap(({ rows }) => rows.flat())
  .map((photo) => [photo.id, photo]));

const opening = {
  id: 'tam-gdzie-koniec',
  sizes: '(min-width: 760px) min(61vw, 810px), calc(100vw - 40px)',
  text: 'Wśród ciemnych pni biegnie ścieżka zasypana liśćmi. Kadr zatrzymuje moment, w którym droga jeszcze prowadzi wzrok, choć jej dalszy przebieg tonie w świetle. Jest w tym ciekawość podszyta niepewnością. „Tam, gdzie koniec” można odczytać jako nazwę miejsca, za którym dalszą drogę trzeba sobie wyobrazić.',
};

const portraits = [
  {
    id: 'gdzies-na-skraju',
    sizes: '(min-width: 760px) min(44vw, 570px), calc(100vw - 54px)',
    text: 'Rozproszone światło nadaje scenie spokój. Filip wspomina ten widok.',
    quote: 'Żadne zdjęcie nie oddaje w pełni tego, co widziałem na miejscu. To ujęcie jest najbliższe tamtemu widokowi. Słońce przebija się przez korony drzew, a mgła tłumi jego światło. Mimo mgły widać, jak daleko sięga las i gdzie się kończy. Stąd tytuł «Gdzieś na skraju».',
  },
  {
    id: 'droga-drzew',
    sizes: '(min-width: 760px) min(36vw, 470px), calc(100vw - 54px)',
    text: 'Przycięte pnie i długie cienie prowadzą wzrok w głąb pola. To ich rytm podsuwa skojarzenie z „Drogą drzew”. Filip pamięta z tej sesji także mróz.',
    quote: 'Tego dnia świeciło słońce i panował siarczysty mróz. Palce zdrętwiały mi z zimna i coraz trudniej było robić zdjęcia. Wciąż miałem ochotę fotografować.',
  },
];

const closing = {
  id: 'czarne-jezioro',
  sizes: '(min-width: 760px) 690px, calc(100vw - 40px)',
  text: 'Drobne kryształki łapią światło na zakrzywionej powierzchni. Zbliżenie wydobywa granicę między szorstką fakturą a gładką czernią. Zaskakuje zmiana skali. Drobiny mogą przypominać lód albo fale oglądane z daleka, jak na tytułowym „Czarnym jeziorze”.',
};

function PhotoStory({ story, className = '' }) {
  const photo = photosById.get(story.id);
  return (
    <figure className={`photo-story ${className}`}>
      <PhotoImage photo={photo} sizes={story.sizes} loading="lazy" />
      <figcaption className="photo-story-note">
        <h3>{photo.title}</h3>
        <p>{story.text}{story.quote && <> <q>{story.quote}</q></>}</p>
      </figcaption>
    </figure>
  );
}

export function PhotoStories() {
  return (
    <section className="photo-stories" aria-labelledby="radosc-fotografowania">
      <div className="photo-stories-paper">
        <div className="photo-stories-inner">
          <h2 id="radosc-fotografowania">Radość fotografowania</h2>
          <PhotoStory story={opening} className="photo-story-opening" />
          <div className="photo-story-spread">
            {portraits.map((story) => <PhotoStory key={story.id} story={story} />)}
          </div>
        </div>
      </div>
      <div className="photo-stories-inner photo-stories-ending">
        <PhotoStory story={closing} className="photo-story-ending" />
      </div>
    </section>
  );
}
