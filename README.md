# Find The Path - Generator Łamigłówek dla Amazon KDP

**Find The Path** to narzędzie oparte o Node.js służące do szybkiego i seryjnego generowania popularnych łamigłówek typu "znajdź ukrytą drogę" dla dzieci. Narzędzie zostało stworzone m.in. z myślą o autorach książek typu Low/Medium Content platformy Amazon KDP. Skrypt pozwala wygenerować dziesiątki zagadek naraz do postaci gotowych do druku plików PDF.

## 🚀 Możliwości
* Automatyczne generowanie unikalnych łamigłówek, w których gracz podąża po określonej ścieżce kierunkowej na zamkniętej siatce.
* Regulowany poziom trudności: zmiana wielkości siatki (np. 4x4, 5x7) oraz zmiana liczby kroków (np. 10 ruchów).
* Generowanie gotowych rozwiązań (strony zagadki z ukrytym i ujawnionym polem końcowym).
* Wysoka jakość i elastyczność - generowanie z HTML/SVG do formatu PDF zapewnia zachowanie ostrości grafiki.

## ⚙️ Wymagania i Instalacja
Do poprawnego działania skryptu wymagany jest **Node.js** oraz menedżer pakietów **npm**.

1. Pobierz lub sklonuj repozytorium do wybranego folderu.
2. Otwórz terminal / wiersz poleceń i w głównym folderze wpisz:
   ```bash
   npm install
   ```
3. Przed pierwszym użyciem warto upewnić się, że pobrana jest zintegrowana przeglądarka dla biblioteki Puppeteer (odpowiadająca za renderowanie PDFów):
   ```bash
   npx puppeteer browsers install chrome
   ```

## 🎮 Jak używać generatora?
1. Otwórz plik `find_the_path.js`.
2. Zjedź na sam dół do wywołania głównej funkcji i dostosuj parametry pod swoje preferencje:
   ```javascript
   const numQuizzes = 20;   // Liczba łamigłówek do wygenerowania
   const numMoves = 10;     // Liczba kroków (poziom trudności)
   const gridRows = 5;      // Liczba wierszy (wysokość planszy)
   const gridCols = 7;      // Liczba kolumn (szerokość planszy)
   ```
3. Otwórz konsolę w katalogu głównym i uruchom:
   ```bash
   node find_the_path.js
   ```
4. Wygenerowane łamigłówki (zarówno same zagadki jak i materiały z odpowiedziami) pojawią się w folderze `/quizzes/` odpowiednio poukładane według rozdzielczości siatki i ilości ruchów.

## 📁 Zawartość paczki
- `find_the_path.js` - główny silnik i generator logiki.
- `quiz-template.html` - szablon szkieletu HTML renderowanego przed zapisem do PDF.
- `package.json` - metadane projektu oraz lista zależności.

## 📝 Uwagi
Katalog wyjściowy z nagenerowanymi quizami `quizzes` oraz katalog paczek `node_modules` są z założenia wykluczone przez system kontroli wersji (`.gitignore`).
