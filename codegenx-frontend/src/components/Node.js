import React from "react";

export default function Node({ id, title, top, left, unlocked, completed, onClick }) {
  return (
    <div
      className={`node ${unlocked ? "unlocked" : "locked"} ${completed ? "completed" : ""}`}
      style={{ top, left }}
      onClick={() => unlocked && onClick()}
      title={unlocked ? title : "Locked — finish previous node"}
    >
      <div className="node-inner">
        <span>{title}</span>
        {!unlocked && <small className="lock">🔒</small>}
        {completed && <small className="done">✓</small>}
      </div>
    </div>
  );
}
