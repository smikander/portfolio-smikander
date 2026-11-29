import { useTranslation } from "react-i18next";
//import '../../i18n';
import "./SudokuDemo.css";

function SudokuDemo() {
  const { t } = useTranslation();
console.log(t("sudoku.title"))
  return (
    <section className="sudoku-demo">
      <h2>{t("sudoku.title")}</h2>

      <p className="sudoku-description">
        {t("sudoku.description")}
      </p>

      <p className="sudoku-technologies">
        React · JavaScript · CSS · Vitest
      </p>

      <p>{t("sudoku.demoIntro")}</p>

      <div className="sudoku-frame-container">
        <iframe
          src="https://smikander.github.io/sudoku-game/"
          title={t("sudoku.iframeTitle")}
          loading="lazy"
          allowFullScreen
        />
      </div>

      <div className="sudoku-links">
        <a
          href="https://smikander.github.io/sudoku-game/"
          target="_blank"
          rel="noopener noreferrer"
          className="sudoku-external-link"
        >
          {t("sudoku.openGame")}
        </a>

        <a
          href="https://github.com/smikander/sudoku-game"
          target="_blank"
          rel="noopener noreferrer"
          className="sudoku-external-link"
        >
          {t("sudoku.github")}
        </a>
      </div>
    </section>
  );
}

export default SudokuDemo;
