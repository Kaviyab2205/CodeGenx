import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { coy, okaidia } from "react-syntax-highlighter/dist/esm/styles/prism";
import "./Phase2.css";

function Phase2() {
  const [program, setProgram] = useState("");
  const [solutions, setSolutions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [theme, setTheme] = useState("dark");
  const [showComparison, setShowComparison] = useState(false);

  const navigate = useNavigate();
  const syntaxThemes = { light: coy, dark: okaidia };

  const handleGenerate = async () => {
    if (!program.trim()) return alert("⚠️ Enter code!");
    const qPattern = /\b(what|how|why|difference|define)\b/i;
    if (qPattern.test(program)) return alert("⚠️ Only paste code!");

    try {
      const res = await axios.post("http://localhost:5000/generate", {
        question: program,
      });

      let sols = Array.isArray(res.data.solutions)
        ? res.data.solutions
        : res.data.solutions
            .split(/Solution\s*\d*[:-]?/i)
            .filter((s) => s.trim() !== "");

      setSolutions(
        sols.map((s) => ({
          code: s,
          explanation: "This is AI generated optimization 🙌",
        }))
      );
      setActiveIndex(0);
    } catch (err) {
      console.error(err);
      alert("⚠️ Error generating solutions");
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("✅ Copied!");
  };

  const handleDownload = (text, name) => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
  };

  return (
    <div className={`phase2-container ${theme}`}>
      {/* Theme Toggle */}
      <button
        className="theme-toggle-btn"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      {/* Main Card */}
      <div className="phase2-card">
        <div className="top-row">
          <h1 className="phase2-title">⚡ AI Code Optimizer</h1>
          <button onClick={() => navigate("/")} className="back-btn">🏠 Home</button>
        </div>

        <textarea
          className="phase2-textarea"
          placeholder="Paste your code here..."
          value={program}
          onChange={(e) => setProgram(e.target.value)}
        />

        <div className="buttons-row">
          <button className="generate-btn" onClick={handleGenerate}>
            🚀 Generate
          </button>

          {solutions.length > 0 && (
            <button
              className="compare-toggle-btn"
              onClick={() => setShowComparison(!showComparison)}
            >
              {showComparison ? "🔄 View Single" : "📊 Compare"}
            </button>
          )}
        </div>

        {/* ✅ Carousel View */}
        {solutions.length > 0 && !showComparison && (
          <div className="carousel-view">
            <div className="solution-box">
            

              <div className="code-container">
                <SyntaxHighlighter
                  language="javascript"
                  style={syntaxThemes[theme]}
                  wrapLongLines
                  showLineNumbers
                  customStyle={{
                    background: "transparent",
                  }}
                >
                  {solutions[activeIndex].code}
                </SyntaxHighlighter>
              </div>

              <p className="solution-explanation">
                {solutions[activeIndex].explanation}
              </p>

              <div className="solution-actions">
                <button onClick={() => handleCopy(solutions[activeIndex].code)}>
                  📋 Copy
                </button>
                <button
                  onClick={() =>
                    handleDownload(
                      solutions[activeIndex].code,
                      `solution_${activeIndex + 1}.txt`
                    )
                  }
                >
                  💾 Download
                </button>
              </div>

             
            </div>
          </div>
        )}

        {/* ✅ Comparison View */}
        {solutions.length > 0 && showComparison && (
          <div className="comparison-view">
            {solutions.map((sol, idx) => (
              <div key={idx} className="comparison-card">
                <h3>Solution {idx + 1}</h3>
                <div className="code-container">
                  <SyntaxHighlighter
                    language="javascript"
                    style={syntaxThemes[theme]}
                    wrapLongLines
                    showLineNumbers
                  >
                    {sol.code}
                  </SyntaxHighlighter>
                </div>
                <p className="solution-explanation">{sol.explanation}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Phase2;
