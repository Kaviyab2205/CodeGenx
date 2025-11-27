import React, { useState } from "react";

/*
 Very simple challenge implementation:
  - For demonstration, challenge text is generic.
  - In production you would add multiple challenge types per concept.
*/
export default function ChallengeModal({ conceptKey, concept, onClose, onSolved }) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);

  // naive challenge: type of small riddle or expected word (demo)
  const correctAnswers = {
    Variables: ["variable", "variables", "x = 10"],
    "Data Types": ["int", "string", "float"],
    Loops: ["for", "while", "loop"],
    Operators: ["+", "-", "*", "/"],
    Functions: ["def", "function", "return"],
    OOP: ["class", "object", "inheritance"],
    Recursion: ["base case", "recursive"],
    Exception: ["try", "catch", "except", "exception"],
    "Exception Handling": ["try", "except", "catch"]
  };

  function submit() {
    const expected = correctAnswers[concept.title] || [];
    const ok = expected.some((e) => answer.toLowerCase().includes(e));
    if (ok) {
      setFeedback({ ok: true, text: "Great! Challenge solved." });
      setTimeout(() => onSolved(), 700);
    } else {
      setFeedback({ ok: false, text: "Not quite — try a hint. (Hint: look at keywords in the example.)" });
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="challenge-modal">
        <h3>Challenge — {concept.title}</h3>
        <p>Solve a quick micro-task below to unlock this concept.</p>

        <div className="challenge-box">
          <p><strong>Task:</strong> Type a keyword that relates to this concept (e.g. "for", "class", "try").</p>
          <input value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer..." />
          <div className="challenge-actions">
            <button onClick={submit} className="primary">Submit</button>
            <button onClick={onClose} className="ghost">Cancel</button>
          </div>
          {feedback && <p className={`feedback ${feedback.ok ? "ok" : "fail"}`}>{feedback.text}</p>}
        </div>
      </div>
    </div>
  );
}
