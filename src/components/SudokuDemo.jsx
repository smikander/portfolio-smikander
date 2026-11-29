
import "./SudokuDemo.css";

function SudokuDemo() {
  return (
    <section className="sudoku-demo">
      <h2>Play Sudoku</h2>
      <p>Try my Sudoku game directly here!</p>

      <div className="sudoku-frame-container">
        <iframe
          src="https://smikander.github.io/sudoku-game/"
          title="Interactive Sudoku Game"
          loading="lazy"
          allowFullScreen
        />
      </div>

      <a
        href="https://smikander.github.io/sudoku-game/"
        target="_blank"
        rel="noopener noreferrer"
        className="sudoku-external-link"
      >
        Open game in a new tab
      </a>
    </section>
  );
}

export default SudokuDemo;
