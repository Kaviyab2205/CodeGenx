import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { questions, topicsData } from "./data/questions";

import "./PracticePage.css";
import Confetti from "react-confetti"; // 🎉 optional celebration

function PracticePage() {
  const { topic, qid } = useParams();
  const navigate = useNavigate();

  const topicKey = topic?.toLowerCase();
  const question = questions[topicKey]?.[qid] || "Unknown Question";

  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("java");
  const [output, setOutput] = useState("");
  const [solutions, setSolutions] = useState([]);
  const [loadingRun, setLoadingRun] = useState(false);
  const [loadingGenerate, setLoadingGenerate] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleRun = async () => {
    setLoadingRun(true);
    setFeedback("");
    setAttempts(attempts + 1);
    try {
      const res = await axios.post("http://localhost:5000/run", { code, language });
      setOutput(res.data.output || "No output");
      if (res.data.success) {
        setFeedback("🏆 Correct Output! Keep going!");
        setCompleted(true);
      } else {
        setFeedback("⚠️ Output mismatch. Try again!");
        setCompleted(false);
      }
    } catch {
      setOutput("⚠️ Error running code");
    }
    setLoadingRun(false);
  };

  const handleGenerate = async () => {
    setLoadingGenerate(true);
    try {
      const res = await axios.post("http://localhost:5000/generate", { question });
      const sols = res.data.solutions
        .split(/Solution\s*\d*[:-]?/i)
        .filter((s) => s.trim().length > 0);
      setSolutions(sols);
    } catch {
      setSolutions(["⚠️ Error generating solutions"]);
    }
    setLoadingGenerate(false);
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <div className={`practice-page full ${theme}`}>
      {completed && <Confetti numberOfPieces={300} />}
      {/* Sidebar */}
      <div className="sidebar">
        <h3>📚 {topic} Questions</h3>
        {Object.keys(questions[topicKey] || {}).map((key) => (
          <button
            key={key}
            className={`sidebar-btn ${key === qid ? "active" : ""}`}
            onClick={() => navigate(`/practice/${topic}/${key}`)}
          >
            Q{parseInt(key) + 1}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="main-content">
        <div className="header">
          <h2>Q: {question}</h2>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="editor-container">
          <textarea
            className="editor"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Write your code here..."
          />
        </div>

        <div className="controls">
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="java">☕ Java</option>
            <option value="python">🐍 Python</option>
            <option value="c">🔵 C</option>
            <option value="cpp">🟦 C++</option>
            <option value="javascript">🟨 JavaScript</option>
          </select>
          <button onClick={handleRun} disabled={loadingRun}>
            {loadingRun ? "Running..." : "🏃 Run Code"}
          </button>
          <button onClick={handleGenerate} disabled={loadingGenerate}>
            {loadingGenerate ? "Generating..." : "✨ Generate Solutions"}
          </button>
        </div>

        {feedback && (
          <div className={`feedback ${completed ? "success" : "error"}`}>{feedback}</div>
        )}

        {output && (
          <div className="output">
            <strong>Output:</strong>
            <pre>{output}</pre>
          </div>
        )}

        {solutions.length > 0 && (
          <div className="solutions">
            <h3>💡 Multiple Logic Solutions</h3>
            {solutions.map((sol, idx) => (
              <pre key={idx} className="solution">{`Solution ${idx + 1}:\n${sol}`}</pre>
            ))}
          </div>
        )}

        <button className="floating-back" onClick={() => navigate(`/questions/${topic}`)}>
          ⬅️ Back
        </button>

        <div className="stats">
          📝 Attempts: {attempts} | ✅ Completed: {completed ? "Yes" : "No"}
        </div>
      </div>
    </div>
  );
}

export default PracticePage;
