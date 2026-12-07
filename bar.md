# Granica lasu — kryteria oceny hero

Celem pierwszej rundy jest dopracowanie skali i położenia tekstu, fotografii oraz odnośnika do galerii. Punktem odniesienia jest obecne hero, wyrenderowane w Brave z aktualnej wersji produkcyjnej. Porównujemy pierwszy ekran przy tym samym rozmiarze i pozycji przewinięcia. [Zestawienie zrzutów](docs/hero-baseline/porownanie.jpg)

## Brief autora i inspiracja

Budujemy autorską galerię fotograficzną „Granica lasu”. W tym etapie pracujemy nad pierwszym ekranem. Autor wskazał angielską stronę główną studia Glinto. Podobają mu się oszczędna kompozycja, nagłówki i liternictwo, strzałki wskazujące cel kliknięcia oraz niewielkie okno ze zmieniającymi się obrazami. [Glinto — Creative studio](https://glinto.co.kr/en)

W naszej galerii proponujemy ocenić dwie rzeczy widoczne na zrzutach. Po pierwsze, czy rozmiar i łamanie tytułu w kroju Newsreader pozwalają dostrzec zarówno nazwę cyklu, jak i pełny kadr „Gdzieś na skraju”. Po drugie, czy napis „Zobacz fotografie” i strzałka w dół są odbierane jako jeden odnośnik prowadzący do zdjęć poniżej. Na stronie Glinto podobną rolę pełni podpisany odnośnik ze strzałką prowadzący do prac studia.

Autor wybrał jedną fotografię i animację inicjowaną najechaniem. Sprawdzamy, czy po najechaniu pojawia się oprawa wokół pełnego kadru i czy po odsunięciu kursora zdjęcie płynnie wraca do początkowego rozmiaru. Podstawą oceny są design system i pięć zrzutów obecnego hero. [Oprawa otwarcia](design-system.md#otwarcie-i-oprawa-wizualna) · [Zrzuty w pełnej rozdzielczości](progress.md#zrzuty-stanu-wyjściowego)

## Kryteria

- **Fotografia.** „Gdzieś na skraju” pozostaje głównym akcentem. Cały kadr 3:4 zachowuje korony drzew i fragment drogi przy prawej krawędzi. Podpis znajduje się bezpośrednio pod zdjęciem.
- **Hierarchia.** Tytuł „Granica lasu” jest czytelny, nazwisko autora i wprowadzenie pozostają przy tytule, a kompozycja daje pierwszeństwo fotografii. Sprawdzamy, czy tekst i zdjęcie dobrze współpracują w jednej i dwóch kolumnach.
- **Układ przy progu 760 px.** Zestawiamy widoki 759 × 844 i 760 × 844. Oceniamy skalę zdjęcia i miejsce odnośnika po obu stronach progu. Proponowany cel pierwszej rundy to zmieścić fotografię, podpis i odnośnik w pierwszym widoku 759 × 844.
- **Telefon i niski laptop.** Na zrzutach 390 × 844 i 1366 × 768 fotografia i odnośnik są widoczne od razu. Porównujemy kandydatów pod kątem czytelności tekstu i odległości między nim a fotografią.
- **Oprawa.** Zachowujemy grafitowe tło, Newsreader, spokojny stan początkowy fotografii i tekstowy odnośnik „Zobacz fotografie”. Zatwierdzony system wyznacza granice zmian kompozycji. [System projektowy](design-system.md#otwarcie-i-oprawa-wizualna)

Po ocenie wizualnej sprawdzimy kompilację, dopasowanie do szerokości ekranu, widoczny fokus, przejście klawiaturą do galerii oraz ładowanie zdjęcia i fontu pod testową podścieżką.

## Kryteria oceny galerii

Stan wyjściowy galerii obejmuje nagłówek „Fotografie” i pierwszą parę zdjęć. Wzorzec Diane Desclaux dostarcza pomysłu na nawigację w czterech kierunkach. W „Granicy lasu” strzałki poziome prowadzą po zdjęciach, a pionowe przechodzą do początku sąsiedniej grupy. [Diane Desclaux](https://dianedesclaux.com/)

- **Przegląd.** Dziesięć fotografii w obu zatwierdzonych grupach. Na szerokim ekranie zestawienia są widoczne obok siebie, na telefonie jedno zdjęcie pod drugim. Koniec każdego kadru i podpis pozostają widoczne.
- **Podgląd.** Kliknięcie albo Enter otwiera całą fotografię z tytułem i roboczym opisem z prototypu. Strzałki działają w obrębie grupy, a Escape zamyka podgląd i przywraca fokus.
- **Pokaz zdjęć.** Jedno duże zdjęcie z podpisem i pozycją w cyklu. Widoczne przyciski i strzałki klawiatury działają zgodnie z podpisami. Odtwarzanie można samodzielnie włączyć i zatrzymać. Przejścia szanują ustawienie ograniczonego ruchu.
- **Oprawa.** Zachowujemy grafit, Newsreader oraz proporcje fotografii. Porównamy galerię i pokaz przy 390 × 844 i 1440 × 900. [System projektowy](design-system.md#fotografie-i-ich-sąsiedztwo)

### Przewijanie pokazu

Wcześniejszy pokaz wymieniał jeden kadr w miejscu. Ruch nowego pasa zdjęć nawiązuje do przykładu Skew Jungika Lee. Na postoju kadr aktywny jest wyprostowany i widoczny w całości. Po bokach widać fragment poprzedniej i następnej pracy, jeśli są dostępne. [Interaction Library — Skew](https://library.jjangik.kr/#skew)

- Przeciągnięcie myszą, przesunięcie palcem i przewijanie przesuwają pas. Po puszczeniu najbliższa praca zajmuje środek.
- Kliknięcie bocznego kadru przesuwa go na środek. Kliknięcie środkowego kadru otwiera jego opis.
- Kierunek i szybkość ruchu wpływają na pochylenie. Ustawienie ograniczonego ruchu wyłącza pochylenie i animację przycisków.
- Klawiatura i dotychczasowe przyciski dalej obsługują pokaz. Na końcu pasa kółko pozwala przewijać stronę.

### Dopracowanie efektu Skew

Porównujemy tę samą pionową pracę „Gdzieś na skraju” na tle dwóch poziomych. Sprawdzamy odstępy przy różnych proporcjach, reakcję na szybki gest i zmianę kierunku oraz powrót do naturalnej geometrii po zatrzymaniu. Boczne zdjęcie ma pozwalać rozpoznać kadr i wybrać go jednym kliknięciem. Poziome przesunięcie powinno podążać za gestem również przy serii małych impulsów kółka. [Komputer przed zmianą](docs/pokaz-skew/przed/pokaz-1440.png) · [Telefon przed zmianą](docs/pokaz-skew/przed/pokaz-390.png)
