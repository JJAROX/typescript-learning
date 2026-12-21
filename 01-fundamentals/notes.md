## Lekcja 1: Czym jest TypeScript i jak działa kompilator

### Definicje własnymi słowami

- Typowanie statyczne vs dynamiczne (do czego przypisany jest typ i kiedy wyjdzie błąd):
  Typowanie dynamiczne - typy przypisywane są do wartości w pamięci, a nie do samych zmiennych. Zmienna x w jednej linijce moze byc numberem a dwie linijki nizej moze byc stringiem. Typy są sprawdzane dopiero w momencie wykonywania programu (runtime).
  Typowanie statyczne - są przypisywanie zmiennym w momencie ich tworzenia. Są weryfikowane podczas kompilacji przed uruchomieniem kodu (compile time). Kompilator wyłapuje błędy.
- Type erasure (co znika po kompilacji i co to oznacza w runtime):
  po kompilacji znika określenie typów więc przy uruchamianiu samego pliku JS-owego moze dojść do sytuacji w której mnozymy stringa np ("5" \* 2)
- Rola `tsc` vs uruchomienie `.ts` w Node v22:
  npx tsc pozwala nam na kompilacje ze sprawdzeniem bledu natomiast node wypacza niektóre niezcisłości związane z określeniem typów.

### Konfiguracja projektu i dobre praktyki

- Dlaczego instalujemy `typescript` lokalnie (`--save-dev`):
  po to abyśmy w projekcie mieli konkretną wersję typescripta i kazdy w zespole działał na tej samej wersji gdyz ma to duze znaczenie
- Po co ustawiamy `rootDir`, `outDir` oraz `noEmitOnError: true`:
  rootDir i ourDir ustawiamy po to aby móc kompilować nasze pliki .ts na .js w z danego miejsca do konkretnego wyjścia.

### Typowe błędy, na które uważać

- Dane z `JSON.parse` / API a typy w TypeScript (przykład pułapki z `+` i `*`):
  JSON.parse tworzy tak zwane typy any, które mogą narobić duzo szkód. No i musimy zawsze patrzeć czy przez przypadek nie przekazujemy stringa tam gdzie nie powinniśmy.
