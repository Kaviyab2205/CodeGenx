import React, { useState } from "react";

function CodingPet({ xp }) {
  const [mood, setMood] = useState("😊");

  return (
    <div className="pet-card">
      <h3>🐧 Your Coding Pet</h3>
      <div className="pet">{mood}</div>
      <p>XP: {xp}</p>
      <button onClick={() => setMood("🎉")}>Cheer Me!</button>
      <button onClick={() => setMood("😴")}>Rest</button>
    </div>
  );
}

export default CodingPet;
