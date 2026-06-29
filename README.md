# Find The Path - Puzzle Generator for Amazon KDP

**Find The Path** is a Node.js-based tool designed for fast, batch generation of popular "find the hidden path" puzzles for children. This tool was created with Low/Medium Content book authors for the Amazon KDP platform in mind. The script allows you to generate dozens of puzzles at once into print-ready PDF files.

## 🚀 Features
* Automatic generation of unique puzzles where the player follows a specific directional path on a closed grid.
* Adjustable difficulty levels: change the grid size (e.g., 4x4, 5x7) and the number of steps (e.g., 10 moves).
* Generation of ready-made solutions (puzzle pages with the final square hidden and revealed).
* High quality and flexibility - generating from HTML/SVG to PDF ensures crisp graphics.

## ⚙️ Requirements and Installation
To run the script correctly, **Node.js** and the **npm** package manager are required.

1. Download or clone the repository to your chosen folder.
2. Open a terminal / command prompt and in the main folder, type:
   ```bash
   npm install
   ```
3. Before the first use, it's worth making sure the integrated browser for the Puppeteer library (responsible for rendering PDFs) is downloaded:
   ```bash
   npx puppeteer browsers install chrome
   ```

## 🎮 How to use the generator?
1. Open the `find_the_path.js` file.
2. Scroll to the very bottom to the main function call and adjust the parameters to your preferences:
   ```javascript
   const numQuizzes = 20;   // Number of puzzles to generate
   const numMoves = 10;     // Number of steps (difficulty level)
   const gridRows = 5;      // Number of rows (board height)
   const gridCols = 7;      // Number of columns (board width)
   ```
3. Open the console in the root directory and run:
   ```bash
   node find_the_path.js
   ```
4. The generated puzzles (both the puzzles themselves and the answer materials) will appear in the `/quizzes/` folder, neatly organized by grid resolution and the number of moves.

## 📁 Package Contents
- `find_the_path.js` - the main engine and logic generator.
- `quiz-template.html` - the HTML skeleton template rendered before saving to PDF.
- `package.json` - project metadata and dependencies list.

## 📝 Notes
The output directory with the generated quizzes `quizzes` and the package directory `node_modules` are excluded by the version control system by design (`.gitignore`).
