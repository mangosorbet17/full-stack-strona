# Granica lasu — plan strony i zasady wizualne

„Granica lasu” to jednostronicowa galeria monochromatycznych fotografii Filipa Sykali. Na otwarciu widz zatrzymuje się przy jednym kadrze. W galerii może porównać, jak mgła, ostre światło i odległość od tematu zmieniają obraz. Pod koniec poznaje te same prace z perspektywy autora.

## Układ strony

| Sekcja | Co widzi odbiorca | Stan na 4 grudnia 2026 |
|---|---|---|
| Otwarcie | Tytuł „Granica lasu”, nazwisko autora, jedno zdanie wprowadzenia, zdjęcie „Gdzieś na skraju” z podpisem i odnośnik „Zobacz fotografie”. | Wdrożone. |
| Fotografie | Jedna galeria z dwiema grupami jedna pod drugą. Zestawienia pozwalają oglądać prace obok siebie, a wybrany kadr można otworzyć z tytułem i opisem. | Układ grup i zakres nawigacji zatwierdzone. Wdrożone są nagłówek i pierwsza para zdjęć. |
| Opowieść o procesie | „Radość fotografowania” prowadzi od leśnej ścieżki przez skraj lasu i szpaler drzew do detalu. Każdy z czterech pełnych kadrów ma jedną opowieść. | Wdrożone z dwoma zatwierdzonymi cytatami i roboczą redakcją pozostałego tekstu. |
| Stopka | Podpis autora i odnośnik prowadzący z powrotem do fotografii. | Propozycja. |

## Otwarcie i oprawa wizualna

Stronę otwiera `gdziesNaSkraju.jpg`. Pełny pionowy kadr **3:4** zachowuje zarówno korony sosen, jak i wąski fragment drogi przy prawej krawędzi. Widać, gdzie mimo mgły kończy się las. Podpis znajduje się pod obrazem. Po najechaniu fotografii myszą cały kadr płynnie zmniejsza się do 94% rozmiaru, odsłaniając jasne passe-partout, nieco szersze u dołu. Po odsunięciu kursora wraca do początkowej skali. Na ekranach dotykowych i przy ustawieniu ograniczonego ruchu zdjęcie pozostaje nieruchome.

Od szerokości **760 px** tekst stoi po lewej, a fotografia po prawej. Tytuł dzieli się na dwie linie po słowie „Granica”. Pod nazwiskiem widnieje wprowadzenie „Fotografie z miejsc, w których las spotyka codzienny krajobraz.”, a pod nim odnośnik do galerii. Poniżej 760 px układ przechodzi w jedną kolumnę z tytułem bez wymuszonego podziału, krótkim tekstem nad zdjęciem i odnośnikiem pod podpisem.

Poniższe wartości pochodzą z wdrożonego otwarcia i początku galerii. Są punktem odniesienia przy projektowaniu dalszych sekcji.

| Element | Obecny styl |
|---|---|
| Paleta | Ciepły grafit `#222320` w tle, złamana biel `#F2F1EB` dla głównego tekstu i obrysu fokusu, przygaszona szarość `#C4C4BA` dla wprowadzenia i podpisów. |
| Typografia | Lokalny Newsreader Regular (400), z krojem zastępczym Georgia. Tytuł strony 68–126 px w dwóch kolumnach i 43–68 px w jednej. Nagłówek „Fotografie” 40–72 px, nazwa grupy 24 px, podpis zdjęcia 17 px. |
| Szerokość i odstępy | Otwarcie i galeria mają maksymalnie 1200 px szerokości. Na telefonie otwarcie ma po 20 px marginesu. Podpis zaczyna się 10 px pod zdjęciem. W pierwszej parze zdjęcia wyrównane są do górnej krawędzi i zachowują własne proporcje. |
| Odnośnik do galerii | Podkreślony tekst „Zobacz fotografie” ze strzałką w dół, wysokość pola co najmniej 44 px. Po najechaniu podkreślenie grubieje. Fokus klawiatury ma jasny obrys 2 px odsunięty o 5 px. Odnośnik prowadzi do nagłówka „Fotografie”. |

Dokładne wartości responsywne i warianty obrazów znajdują się w kodzie projektu. [Style](src/style.css) · [Otwarcie](src/Hero.jsx) · [Początek galerii](src/main.jsx)

## Fotografie i ich sąsiedztwo

Autor zatwierdził nazwy i skład obu grup. Na szerokim ekranie powiązane prace można porównać obok siebie. W pierwszej parze poziome „Tam, gdzie koniec” ma szerszą kolumnę niż pionowe „Gdzieś na skraju”, dzięki czemu oba pełne kadry mają tę samą wysokość. Na telefonie zdjęcia układają się pojedynczo, a prace należące do zestawienia następują bezpośrednio po sobie.

| Grupa | Zestawienie plików z katalogu `assets/` | Co łączy kadry |
|---|---|---|
| Las i jego obrzeża | `tamGdzieKoniec.jpg` i `gdziesNaSkraju.jpg` | Spojrzenie w głąb lasu i widok jego granicy. Ta para jest już na stronie. |
| Las i jego obrzeża | `podSlonce.jpg` i `czyściec.jpg` | Zabudowa i infrastruktura w otwartym krajobrazie. Autor potwierdził sąsiedztwo tych dwóch zdjęć. |
| Drzewa i detale | `droga-drzew.jpg`, `droga-galezie.jpg`, `galezie-znak.jpg` | Trzy spojrzenia na rytm pni i gałęzi w ostrym świetle. |
| Drzewa i detale | `konar-muszla.jpg`, `nadzwyczajnaObfitoscCzerwieni.jpg`, `czarne-jezioro.jpg` | Zbliżenia drewna, ściółki i drobnych faktur zmieniają skalę oglądania. |

### Podgląd pojedynczej pracy

**Zatwierdzony zakres.** Otwarta fotografia ma być widoczna w całości, z miejscem na autorski tytuł i opis. Przyciski „Poprzednie” i „Następne” prowadzą po zdjęciach w obrębie otwartej grupy. W planie danych każda praca ma stały identyfikator niezależny od tytułu, grupy i kolejności.

**Podgląd.** Zatrzymanie kursora nad zdjęciem otwiera fotografię i rozmywa tło. Tytuł i opis znajdują się pod pełnym kadrem. Po odsunięciu kursora od podglądu strona wraca do zwykłego wyglądu. Kliknięcie, dotknięcie lub Enter otwiera ten sam kadr z przyciskiem zamknięcia. Strzałki zmieniają zdjęcie w grupie, Escape zamyka podgląd, a fokus wraca do fotografii, z której go otwarto. Dwa odnośniki na początku galerii, po jednym do każdej grupy, pozostają propozycją.

| Ekran | Fotografia | Tytuł | Opis |
|---|---|---|---|
| Od 760 px | Pełny kadr do 86% wysokości ekranu, z uwzględnieniem miejsca na podpis i przyciski. | 28–40 px | 17–19 px |
| Poniżej 760 px | Pełny kadr do szerokości ekranu pomniejszonej o 32 px i do 78% wysokości. | 23–28 px | 16–17 px |

## Zatwierdzony tekst o procesie

**„Gdzieś na skraju”** — światło, granica lasu i pochodzenie tytułu.

> Żadne zdjęcie nie oddaje w pełni tego, co widziałem na miejscu. To ujęcie jest najbliższe tamtemu widokowi. Słońce przebija się przez korony drzew, a mgła tłumi jego światło. Mimo mgły widać, jak daleko sięga las i gdzie się kończy. Stąd tytuł „Gdzieś na skraju”.

**`droga-drzew.jpg`** — fotografowanie w słoneczny, mroźny dzień.

> Tego dnia świeciło słońce i panował siarczysty mróz. Palce zdrętwiały mi z zimna i coraz trudniej było robić zdjęcia. Wciąż miałem ochotę fotografować.

### Układ sekcji „Radość fotografowania”

Jasna powierzchnia w kolorze passe-partout otwiera sekcję po grafitowej galerii. Na szerokim ekranie poziome „Tam, gdzie koniec” ma tekst obok, przy dolnej krawędzi kadru. „Gdzieś na skraju” i „Droga drzew” mają różne szerokości i zaczynają się na różnych wysokościach. „Czarne jezioro” zamyka sekwencję dużym, wyśrodkowanym kadrem na grafitowym tle. Na telefonie wszystkie cztery fotografie pojawiają się w kolejności czytania, z tekstem bezpośrednio pod nimi. Kadry zachowują proporcje, a tekst jest złożony krojem Newsreader. [Treść sekcji](src/PhotoStories.jsx) · [Układ sekcji](src/photo-stories.css)

## Do ustalenia przy dalszych pracach

- Po pierwszym podglądzie galerii autor zdecyduje, czy chce udostępniać bezpośrednie linki do pojedynczych fotografii.
- Do ustalenia pozostają końcowe tytuły i opisy prac oraz redakcja notatek redakcyjnych w sekcji o procesie.
- Do obejrzenia w kolejnym podglądzie pozostają układ sześciu zdjęć grupy „Drzewa i detale” na różnych ekranach oraz rozmieszczenie tekstu i przycisków przy otwartej fotografii.

Strona korzysta z React, Tailwind CSS i Vite. Docelowym miejscem publikacji jest GitHub Pages. Przy kolejnych sekcjach trzeba zachować pełne kadry, czytelny fokus i obsługę klawiatury, a ładowanie zdjęć i fontu sprawdzić również pod docelową ścieżką projektu. [Instrukcje projektu](AGENTS.md)
