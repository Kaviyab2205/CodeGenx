import React, { useState } from "react";

function ChallengeModal({ concept, onClose, onComplete }) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    if (answer.trim() !== "") {
      onComplete();
    }
  };

  return (
    <div className="modal">
      <div className="modal-box">
        <h2>⚔️ Challenge: {concept.title}</h2>
        <p className="mb-2">Write code or answer to continue!</p>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your solution here..."
          className="w-full p-2 border rounded"
          rows={4}
        ></textarea>
        <div className="flex justify-end gap-2 mt-3">
          <button onClick={onClose} className="btn-cancel">Close</button>
          <button onClick={handleSubmit} className="btn-submit">Submit</button>
        </div>
      </div>
    </div>
  );
}

export default ChallengeModal;
