import { useState } from "react";
import { questions } from "../data/questions";
import Result from "./Result";

export default function QuizForm() {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  const handleChange = (qIndex, value) => {
    const updated = [...answers];
    updated[qIndex] = parseInt(value);
    setAnswers(updated);
  };

  const calculateResult = () => {
    const total = answers.reduce((acc, val) => acc + (val || 0), 0);
    const max = questions.length * 20;
    const percentage = (total / max) * 100;

    if (percentage <= 25) return "Paloma";
    if (percentage <= 50) return "Dulce";
    if (percentage <= 75) return "Alejandro";
    if (percentage <= 90) return "Astrit";
    return "Víctor";
  };

  return showResult ? (
    <Result character={calculateResult()} />
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setShowResult(true);
      }}
    >
      {questions.map((q, i) => (
        <div key={i}>
          <p>{q.question}</p>
          {q.options.map((opt, j) => (
            <label key={j}>
              <input
                type="radio"
                name={`q${i}`}
                value={opt.points}
                onChange={(e) => handleChange(i, e.target.value)}
                required
              />
              {opt.text}
            </label>
          ))}
        </div>
      ))}
      <button type="submit">Descubrir quién eres</button>
    </form>
  );
}
