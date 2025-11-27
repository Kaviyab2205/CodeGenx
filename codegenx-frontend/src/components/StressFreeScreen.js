import React from "react";

function StressFreeScreen({ onExit }) {
  return (
    <div className="zen-screen">
      <h2>🌿 Relax Mode</h2>
      <p>Take a deep breath… your journey is safe here.</p>
      <div className="zen-animation">✨ 🌌 ✨</div>
      <button onClick={onExit} className="btn-exit">Back to Learning</button>
    </div>
  );
}

export default StressFreeScreen;
