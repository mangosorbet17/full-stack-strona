const images = import.meta.glob('./media/*.webp', { eager: true, import: 'default', query: '?url' });
const imageWidths = [480, 800, 1200];

function photo(id, title, orientation, alt, description) {
  const image = (width) => images[`./media/${id}-${width}.webp`];
  return {
    id,
    title,
    alt,
    description,
    src: image(800),
    srcSet: imageWidths.map((width) => `${image(width)} ${width}w`).join(', '),
    width: orientation === 'landscape' ? 1200 : 900,
    height: orientation === 'landscape' ? 900 : 1200,
  };
}

export const photoGroups = [
  {
    id: 'las-i-obrzeza',
    title: 'Las i jego obrzeża',
    rows: [
      [
        photo('tam-gdzie-koniec', 'Tam, gdzie koniec', 'landscape',
          'Leśna ścieżka pokryta liśćmi prowadzi między ciemnymi pniami ku jasnej mgle.',
          'Liście pokrywają ścieżkę, która znika w jasnej mgle między drzewami.'),
        photo('gdzies-na-skraju', 'Gdzieś na skraju', 'portrait',
          'Wysokie sosny na skraju lasu. Po prawej przez mgłę przebija słońce.',
          'Na skraju lasu słońce przebija się przez mgłę i oświetla sylwetki sosen.'),
      ],
      [
        photo('pod-slonce', 'Pod słońce', 'landscape',
          'Domy na skraju osiedla widziane przez mgłę, z pasem trawy na pierwszym planie.',
          'Mgła przesłania domy na skraju osiedla. Na pierwszym planie widać pas trawy.'),
        photo('czysciec', 'Czyściec', 'landscape',
          'Rząd samochodów dostawczych i ciężarowych na trawiastym poboczu obok słupów.',
          'Na trawiastym poboczu stoją samochody dostawcze i ciężarówki. Nad nimi biegną przewody.'),
      ],
    ],
  },
  {
    id: 'drzewa-i-detale',
    title: 'Drzewa i detale',
    rows: [
      [
        photo('droga-drzew', 'Droga drzew', 'portrait',
          'Przycięte drzewa przy polu i długi cień padający na porozrzucane gałęzie.',
          'Szpaler przyciętych drzew biegnie wzdłuż otwartego pola. Na pierwszym planie leżą gałęzie.'),
        photo('droga-galezie', 'Droga gałęzi', 'portrait',
          'Ciemne pnie po obu stronach pasa ziemi pokrytego ściętymi gałęziami.',
          'Dwa rzędy przyciętych drzew zbiegają się w oddali. Między nimi ziemię przykrywają gałęzie.'),
        photo('galezie-znak', 'Gałęzie i znak', 'portrait',
          'Okrągły krążek na pniu po prawej, nad stertą gałęzi i pod jasną smugą na niebie.',
          'Na prawym pniu widoczny jest jasny krążek. Nad ciętymi drzewami niebo przecina ukośna smuga.'),
      ],
      [
        photo('konar-muszla', 'Konar i muszla', 'portrait',
          'Zbliżenie ściętego konaru z jasnym przekrojem drewna i warstwową naroślą na korze.',
          'Na ściętym konarze widać warstwową formę. Obok niej odsłania się jasny przekrój drewna.'),
        photo('nadzwyczajna-obfitosc-czerwieni', 'Nadzwyczajna obfitość czerwieni', 'portrait',
          'Mały grzyb wśród igliwia i liści na pierwszym planie. Leśne pnie w tle są nieostre.',
          'Mały grzyb wyrasta wśród igliwia i liści. Za nim zacierają się kontury drzew.'),
        photo('czarne-jezioro', 'Czarne jezioro', 'portrait',
          'Srebrzyste kryształki i refleksy na zakrzywionej, ciemnej powierzchni.',
          'Drobne kryształki przypominające szron przechodzą po skosie w gładszą, ciemną powierzchnię.'),
      ],
    ],
  },
];
