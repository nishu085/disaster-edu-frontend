import React, { useMemo, useState } from 'react';

/**
 * Props:
 * - questions: [{ id, question, options:[], answerIndex, explanation }]
 * - onComplete(score, total)
 */
export default function Quiz({ questions = [], onComplete }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const total = questions.length;

  // Stable order; if you want randomize, shuffle here via useMemo.
  const items = useMemo(() => questions, [questions]);

  const handleSelect = (qid, idx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qid]: idx }));
  };

  const submit = () => {
    const score = items.reduce((acc, q) => acc + ((answers[q.id] === q.answerIndex) ? 1 : 0), 0);
    setSubmitted(true);
    onComplete?.(score, total);
  };

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const score = items.reduce((acc, q) => acc + ((answers[q.id] === q.answerIndex) ? 1 : 0), 0);

  return (
    <section className="card" aria-labelledby="quiz-title">
      <h2 id="quiz-title">Quick Check</h2>
      <ol className="quiz-list">
        {items.map((q, i) => {
          const chosen = answers[q.id];
          const isCorrect = submitted && chosen === q.answerIndex;
          const isWrong = submitted && chosen != null && chosen !== q.answerIndex;
          return (
            <li key={q.id} className="quiz-item">
              <p className="quiz-q"><strong>Q{i + 1}.</strong> {q.question}</p>
              <ul className="quiz-options">
                {q.options.map((opt, idx) => {
                  const checked = chosen === idx;
                  const correctOpt = submitted && idx === q.answerIndex;
                  const wrongOpt = submitted && checked && idx !== q.answerIndex;

                  return (
                    <li key={idx}>
                      <label className={
                        "option" +
                        (correctOpt ? " is-correct" : "") +
                        (wrongOpt ? " is-wrong" : "")
                      }>
                        <input
                          type="radio"
                          name={q.id}
                          checked={checked || false}
                          onChange={() => handleSelect(q.id, idx)}
                          disabled={submitted}
                        />
                        <span>{opt}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              {submitted && (
                <div className={"explanation " + (isCorrect ? "ok" : "nope")} role="status" aria-live="polite">
                  {isCorrect ? "✅ Correct." : "❌ Not quite."} {q.explanation}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="quiz-cta">
        {!submitted ? (
          <button className="btn primary" onClick={submit} disabled={Object.keys(answers).length !== total}>
            Submit ({Object.keys(answers).length}/{total})
          </button>
        ) : (
          <>
            <div className="score" aria-live="polite">Score: {score} / {total}</div>
            <button className="btn" onClick={reset}>Retake</button>
          </>
        )}
      </div>
    </section>
  );
}
