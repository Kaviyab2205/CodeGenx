import React, { useState } from "react";
import ChallengeModal from "./challenge/ChallengeModal";

export default function Sidebar({ selected, onComplete, xp, badges, chillMode, onClose }) {
  const [showChallenge, setShowChallenge] = useState(false);

  return (
    <aside className="sidebar">
      <div className="profile">
        <h3>XP: {xp}</h3>
        <div className="badges">
          {badges.length === 0 ? <small>No badges yet</small> : badges.map((b) => <div key={b} className="badge">{b}</div>)}
        </div>
      </div>

      <div className="panel">
        {selected ? (
          <>
            <h2>{selected.content.title}</h2>
            <p><strong>Definition:</strong> {selected.content.definition}</p>
            <pre className="code">{selected.content.example}</pre>

            <p className="tip">Tip: {selected.content.tip}</p>

            <div className="sidebar-actions">
              <button onClick={() => setShowChallenge(true)} className="primary">Take Challenge</button>
              <button onClick={onComplete} className="secondary">Mark Complete</button>
              <button onClick={onClose} className="ghost">Close</button>
            </div>

            {chillMode && <div className="chill-box">Chill Mode: Hints are enabled. Try small steps if stuck.</div>}
          </>
        ) : (
          <div>
            <h2>Welcome Explorer!</h2>
            <p>Select a node to view the concept. Unlock nodes by completing the previous one or solving a short challenge.</p>
            <p>Tip: Use Chill Mode when you feel stressed — smaller tasks and extra hints will appear.</p>
          </div>
        )}
      </div>

      {showChallenge && selected && (
        <ChallengeModal
          conceptKey={selected.key}
          concept={selected.content}
          onClose={() => setShowChallenge(false)}
          onSolved={() => { onComplete(); setShowChallenge(false); }}
        />
      )}
    </aside>
  );
}
