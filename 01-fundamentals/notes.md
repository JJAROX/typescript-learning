## Lekcja 1: Czym jest TypeScript i jak działa kompilator

### Definicje własnymi słowami

- Typowanie statyczne vs dynamiczne (do czego przypisany jest typ i kiedy wyjdzie błąd):
  Typowanie dynamiczne - typy przypisywane są do wartości w pamięci, a nie do samych zmiennych. Zmienna x w jednej linijce moze byc numberem a dwie linijki nizej moze byc stringiem. Typy są sprawdzane dopiero w momencie wykonywania programu (runtime).
  Typowanie statyczne - są przypisywanie zmiennym w momencie ich tworzenia. Są weryfikowane podczas kompilacji przed uruchomieniem kodu (compile time). Kompilator wyłapuje błędy.
- Type erasure (co znika po kompilacji i co to oznacza w runtime):
  po kompilacji znika określenie typów więc przy uruchamianiu samego pliku JS-owego moze dojść do sytuacji w której mnozymy stringa np ("5" \* 2)
- Rola `tsc` vs uruchomienie `.ts` w Node v22:
  npx tsc pozwala nam na kompilacje ze sprawdzeniem bledu natomiast node nie sprawdza typów (usuwa składnie w locie i wykonuje plik jako zwykły js).

### Konfiguracja projektu i dobre praktyki

- Dlaczego instalujemy `typescript` lokalnie (`--save-dev`):
  po to abyśmy w projekcie mieli konkretną wersję typescripta i kazdy w zespole działał na tej samej wersji gdyz ma to duze znaczenie
- Po co ustawiamy `rootDir`, `outDir` oraz `noEmitOnError: true`:
  rootDir i outDir ustawiamy po to aby móc kompilować nasze pliki .ts na .js w z danego miejsca do konkretnego wyjścia. A noEmitOnError w wartości "true" nie przepuszcza nam utworzenie kodu .js w momencie gdy mamy jakies bledy typow w pliku .ts

### Typowe błędy, na które uważać

- Dane z `JSON.parse` / API a typy w TypeScript (przykład pułapki z `+` i `*`):
  JSON.parse zwraca typ any, który moze narobić duzo szkód. No i musimy zawsze patrzeć czy przez przypadek nie przekazujemy stringa tam gdzie nie powinniśmy. Przykład: 50 + "15" = 5015, "abc" \* 2 = NaN

## Lekcja 2: Zmienne, typy podstawowe, Type Inference i const vs let

### Definicje i zasady

- Typy prymitywne w TS (dlaczego małą literą zamiast wielką):
  Poniewaz małe stosujemy do definicji typów a duze do konwersji dany z typem any na np: Number(...) i do obiektow
- Type inference — kiedy ufać kompilatorowi, a kiedy pisać typ jawnie (3 przypadki):
  Ufamy gdy mamy przypisane dane do zmiennych. Jawnie przypisujemy przy tworzeniu funkcji, przy zmiennych niezdefiniowanych oraz trzecim głównym zastosowaniem jawnych typów jest narzucenie sztywnego kontraktu (np. na zwracany typ funkcji lub kształt obiektu). Przy const obj = { role: "admin" } zapisz precyzyjniej, że obj jest stałą referencją, ale samo pole role wewnątrz obiektu można modyfikować, dlatego TS wnioskuje szeroki typ string, a nie "admin".
- `const` vs `let` przy prymitywach i przy obiektach (referencja vs kopia przez `{ ...obj }`):
  let przy prymitywach od razu pozwala zdefiniowac przy przypisanej zmiennej typ, const zaś przypisuje typ jako wartość zmiennej. Kopia czyli {...obj} pozwala na skopiowanie danych ale nie manipulowaniu nimi w głownym źródle.
- Różnica we wnioskowaniu typów między `let x = "admin"`, `const y = "admin"` i `const obj = { role: "admin" }`:
  W sumie to tak jak powyzej a w ostatnim przykładzie przypisujemy stała zmiennej role defnicując jej typ jako string

### Typowe błędy, na które uważać

- Deklaracja `let x;` bez typu i bez wartości:
  Później będziemy mogli przypisać jakikolwiek typ do tej zmiennej a tego nie chcemy
- Konwersja napisu `"false"` / `"true"` z JSON na `boolean` (pułapka z `Boolean("false")` oraz `=== true` vs `=== "true"`):
  Gdy otrzymujemy dane np: z API to musimy przypisać ich wartość z uzyciem === "true" gdyz Boolean("false") zwraca true (każdy niepusty tekst jest truthy), a porównanie "true" === true zwraca false (bo === sprawdza też typ, a JSON podał napis, nie boolean).
