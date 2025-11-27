import React, { useState } from "react";
import ChallengeModal from "./ChallengeModal";
//import "./SkillTree.css";

const concepts = [
  { id: 1, title: "Variables", unlocked: true },
  { id: 2, title: "Data Types", unlocked: false },
  { id: 3, title: "Loops", unlocked: false },
  { id: 4, title: "Functions", unlocked: false },
  { id: 5, title: "OOP", unlocked: false },
];

function SkillTree({ onWin }) {
  const [nodes, setNodes] = useState(concepts);
  const [activeChallenge, setActiveChallenge] = useState(null);

  const handleNodeClick = (node) => {
    if (node.unlocked) setActiveChallenge(node);
  };

  const handleChallengeComplete = () => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === activeChallenge.id + 1 ? { ...n, unlocked: true } : n
      )
    );
    onWin(); // award XP or pet action
    setActiveChallenge(null);
  };

  return (
    <div className="skill-tree">
      {nodes.map((node, index) => (
        <div
          key={node.id}
          className={`node ${node.unlocked ? "unlocked" : "locked"}`}
          style={{ top: `${index * 100}px`, left: `${index * 120}px` }}
          onClick={() => handleNodeClick(node)}
        >
          {node.title}
        </div>
      ))}
      {activeChallenge && (
        <ChallengeModal
          concept={activeChallenge}
          onClose={() => setActiveChallenge(null)}
          onComplete={handleChallengeComplete}
        />
      )}
    </div>
  );
}

export default SkillTree;
