import css from "./Options.module.css";

export default function Options({ onLeaveFeedback, onReset, total }) {
  return (
    <section className={css.section}>
      <div className={css.buttons}>
        <button
          type="button"
          className={css.btn}
          onClick={() => onLeaveFeedback("good")}
        >
          Good
        </button>

        <button
          type="button"
          className={css.btn}
          onClick={() => onLeaveFeedback("neutral")}
        >
          Neutral
        </button>

        <button
          type="button"
          className={css.btn}
          onClick={() => onLeaveFeedback("bad")}
        >
          Bad
        </button>

        {total > 0 && (
          <button type="button" className={css.btnReset} onClick={onReset}>
            Reset
          </button>
        )}
      </div>
    </section>
  );
}
