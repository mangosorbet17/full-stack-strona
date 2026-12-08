# Granica lasu — postęp prac nad hero

**Stan na 4 grudnia 2026.** Pierwsza runda hero zakończona i gotowa do oceny autora. [Kryteria oceny](bar.md) · [Procedura Design Loop](.agents/skills/design-loop/SKILL.md)

**Wywiad zakończony.** Autor określił cel strony, wskazał Glinto jako inspirację oraz wybrał design system i pięć zrzutów hero jako materiały do dalszej pracy. Autor wybrał animację jednej fotografii po najechaniu. [Brief autora i inspiracja](bar.md#brief-autora-i-inspiracja)

## Zrzuty stanu wyjściowego

| Widok | Obserwacja | Zrzut PNG |
|---|---|---|
| Telefon 390 × 844 | Cały kadr, podpis i odnośnik mieszczą się w pierwszym ekranie. | [390 × 844](docs/hero-baseline/hero-390x844.png) |
| 759 × 844, jedna kolumna | Zdjęcie mieści się na ekranie. Podpis wypada przy dolnej krawędzi, a odnośnik jest widoczny po przewinięciu. | [759 × 844](docs/hero-baseline/hero-759x844.png) |
| 760 × 844, dwie kolumny | Odnośnik mieści się w pierwszym ekranie. Szerokość obrazu spada z 473 do 371 px względem widoku 759 × 844. | [760 × 844](docs/hero-baseline/hero-760x844.png) |
| Niski ekran laptopa 1366 × 768 | Pełny kadr, tekst i odnośnik widać od wejścia. | [1366 × 768](docs/hero-baseline/hero-1366x768.png) |
| Komputer 1440 × 900 | Pełny kadr, tekst i odnośnik widać od wejścia. | [1440 × 900](docs/hero-baseline/hero-1440x900.png) |

Wstępna obserwacja do pierwszej rundy to zmiana kompozycji przy 760 px. Porównanie całego hero pokaże, czy można poprawić widoczność odnośnika przy 759 px i zachować dominujący kadr. [Zestawienie](docs/hero-baseline/porownanie.jpg)

## Sprawdzenie stanu wyjściowego

Kompilacja Vite powiodła się. Brave w trybie headless załadował font Newsreader i zdjęcie WebP spod lokalnej podścieżki `/granica-lasu/`. We wszystkich pięciu rozmiarach Tab i Enter przeniosły fokus do nagłówka „Fotografie”. W tej próbie układ mieścił się w szerokości ekranu i przeglądarka nie zgłosiła wyjątków JavaScript.

Reguły inspektora stylistycznego zwróciły uwagi o palecie, tekstowej formie odnośnika, braku wideo i trzech obrazach na częściowo zbudowanej stronie. Kryteria dla tej sekcji wynikają z zatwierdzonej oprawy i sprawdzają faktyczną widoczność odnośnika.

## Runda 1 — fotograficzna oprawa na najechanie

W ocenie własnej wariant spełnia brief, zasady wizualne i kryteria kompozycji. W hero jest jedna fotografia. Po najechaniu wokół pełnego kadru odsłania się jasne passe-partout, a podpis zachowuje położenie. Przy 759 × 844 px podpis i odnośnik mieszczą się na ekranie. Dolna krawędź odnośnika znajduje się teraz na wysokości 814 px od góry, wcześniej na 922 px. [Porównanie pięciu formatów](docs/hero-runda-1/porownanie.jpg) · [Zdjęcie po najechaniu](docs/hero-runda-1/najechanie.webp)

Kompilacja produkcyjna i testy w Brave przeszły. Na czterech ekranach z emulacją myszy sprawdzono zmianę skali do 94% i powrót do 100%. W emulacji telefonu i przy ustawieniu ograniczonego ruchu zdjęcie utrzymało początkową skalę. W pięciu widokach odnośnik był widoczny, Tab i Enter przeniosły fokus do galerii, font i fotografia załadowały się pod podścieżką, a treść mieściła się w szerokości ekranu. Wariant czeka na odbiór autora.

## „Radość fotografowania” — 8 grudnia 2026

Sekcja po galerii ma cztery pełne kadry i po jednym akapicie na fotografię. Jasna rozkładówka, zróżnicowana wysokość pionów i grafitowy finał odróżniają ją od przeglądu prac. Skład Newsreaderem zachowuje ciągłość typografii. Na telefonie tekst pozostaje bezpośrednio pod właściwym kadrem. Wykorzystano dwa zatwierdzone cytaty. Pozostałe fragmenty są roboczymi odczytaniami zdjęć i tytułów. [Komputer](docs/radosc-fotografowania/komputer.jpg) · [Tablet](docs/radosc-fotografowania/tablet.jpg) · [Telefon](docs/radosc-fotografowania/telefon.jpg)

Kompilacja, kontrola źródeł sekcji i sprawdzenie struktury czterech opowieści przeszły. Brave przy 1440 × 900, 768 × 1024 i 390 × 844 pokazał wszystkie zdjęcia bez poziomego przepełnienia i błędów konsoli. Inspektor całej strony zgłosił brak ruchu przy samym przewijaniu oraz uwagi o jasnym tle, liczbie rozmiarów tekstu, odnośniku w hero i braku wideo.
