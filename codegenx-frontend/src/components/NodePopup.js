import React from "react";
import "./KnowledgeMap.css";

function NodePopup({ node }) {
  return (
    <div className="concept-card">
      <h2>{node.title}</h2>
      <p><strong>Definition:</strong> {node.definition}</p>
      <pre className="code-block">{node.example}</pre>
      <p className="tip">💡 Tip: {node.tip}</p>
    </div>
  );
}

export default NodePopup;
