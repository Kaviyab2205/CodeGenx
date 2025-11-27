import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const LS_PROGRESS = "ke_progress_v1";
const LS_XP = "ke_xp_v1";
const LS_STREAK = "ke_streak_v1";

const topics = [
  { key: "arrays", title: "📚 Arrays", desc: "Master fundamentals of indexing & operations" },
  { key: "strings", title: "🔠 Strings", desc: "Manipulate, reverse, encode & decode" },
  { key: "loops", title: "🔁 Loops", desc: "Repeat logic with control & efficiency" },
  { key: "recursion", title: "🌀 Recursion", desc: "Smart functions that call themselves" },
  { key: "sorting", title: "⚡ Sorting & Searching", desc: "Organize and find data fast" },
  { key: "dp", title: "🧩 Dynamic Program", desc: "Optimize using memory & patterns" },
  { key: "ds", title: "📦 Data Structures", desc: "Store and manage data like a pro" },

  // NEW ADDITIONS
  { key: "graphs", title: "🌐 Graphs", desc: "Explore nodes, edges & traversal algorithms" },
  { key: "greedy", title: "💡 Greedy Algorithms", desc: "Make optimal choices step by step" },
  { key: "backtracking", title: "🔄 Backtrack", desc: "Solve puzzles with recursive trials" },
  { key: "bitmasking", title: "🔢 Bitmasking", desc: "Manipulate bits for optimization & subsets" },
  { key: "math", title: "➗ Math & Number Theory", desc: "Prime, gcd, lcm & combinatorics" },
];

function Dashboard() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState({});
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedProg = JSON.parse(localStorage.getItem(LS_PROGRESS)) || {};
    const storedXp = Number(localStorage.getItem(LS_XP)) || 0;
    const storedStreak = Number(localStorage.getItem(LS_STREAK)) || 0;

    setProgress(storedProg);
    setXp(storedXp);
    setStreak(storedStreak);
  }, []);

  function getTopicProgress(key) {
    return progress[key] ? progress[key].length || 0 : 0;
  }

  function getLevel() {
    return Math.floor(xp / 200);
  }

  function getNextLevelXP() {
    return (getLevel() + 1) * 200;
  }

  const filteredTopics = topics.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* XP + Level + Streak */}
      <div className="user-progress">
        <span className="xp">🔥 XP: {xp} / {getNextLevelXP()}</span>
        <span className="level">🏆 Level: {getLevel()}</span>
        <span className="streak">📈 Streak: {streak} day(s)</span>
      </div>

      <h1 className="title fade-slide">🚀 Your Coding Practice Hub</h1>
      <p className="subtitle">Select a topic and continue your journey</p>

      {/* Search */}
      <input
        type="text"
        className="topic-search"
        placeholder="🔍 Search topics..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="topics-grid">
        {filteredTopics.map((t, index) => {
          const topicProgress = getTopicProgress(t.key);
          const stars = "⭐".repeat(topicProgress % 3);
          const progressPercent = Math.min((topicProgress / 10) * 100, 100);

          return (
            <div
              key={t.key}
              className="topic-card card-anim"
              style={{ animationDelay: `${index * 0.15}s` }}
              onClick={() => navigate(`/questions/${t.key}`)}
            >
              <div className="topic-title">{t.title}</div>
              <p className="topic-desc">{t.desc}</p>

              {/* Progress bar */}
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="topic-stars">{stars}</div>

              {/* Badge */}
              {progressPercent === 100 && <div className="badge">🏅 Completed!</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;
