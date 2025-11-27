import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Phase3Dashboard.css";

function Phase3Dashboard() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userCode, setUserCode] = useState("");
  const [selectedLang, setSelectedLang] = useState("java"); // default language
  const [generatedSolutions, setGeneratedSolutions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get("http://localhost:5000/questions");
        setQuestions(res.data.questions || []);
      } catch (err) {
        console.error(err);
        setError("⚠️ Unable to fetch questions. Please check the backend.");
      }
    };
    fetchQuestions();
  }, []);

  if (questions.length === 0)
    return <p className="loading-text">Loading questions...</p>;

  const currentQuestion = questions[currentIndex];

  const handleGenerateSolutions = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/generate", {
        question: currentQuestion,
      });
      let sols = res.data.solutions
        .split(/Solution\s*\d*[:-]?/i)
        .filter((s) => s.trim().length > 0);
      setGeneratedSolutions(sols);
    } catch (err) {
      console.error(err);
      setError("⚠️ Error generating solutions. Try again.");
    }
    setLoading(false);
  };

  const handleRunCode = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/run", {
        code: userCode,
        language: selectedLang,
      });
      setOutput(res.data.output || "No output");
    } catch (err) {
      console.error(err);
      setOutput("");
      setError("⚠️ Error running code. Please check your backend/compiler.");
    }
    setLoading(false);
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(generatedSolutions.join("\n\n"));
    alert("✅ All solutions copied!");
  };

  const handleCopySingle = (solution) => {
    navigator.clipboard.writeText(solution);
    alert("✅ Solution copied!");
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserCode("");
      setGeneratedSolutions([]);
      setOutput("");
      setError("");
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setUserCode("");
      setGeneratedSolutions([]);
      setOutput("");
      setError("");
    }
  };

  return (
    <div className="dashboard-bg animate-gradient">
      <div className="dashboard-container animate-fade-in">
        <h1 className="dashboard-title">🚀 Assessment Dashboard</h1>

        {/* Navigation */}
        <div className="navigation">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="button-nav"
          >
            ⬅️ Previous
          </button>
          <span className="question-count">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <button
            onClick={handleNext}
            disabled={currentIndex === questions.length - 1}
            className="button-nav"
          >
            Next ➡️
          </button>
        </div>

        {/* Question Card */}
        <div className="card question-card">
          <strong className="text-indigo-700">Q{currentIndex + 1}:</strong>
          <p className="mt-2 text-gray-800">{currentQuestion}</p>
        </div>

        {/* User Code Card */}
        <div className="card code-card">
          {/* Language Dropdown */}
          <select
            className="mb-3 p-2 rounded-lg border border-gray-300"
            value={selectedLang}
            onChange={(e) => {
              setSelectedLang(e.target.value);
              setOutput(""); // reset output when language changes
            }}
          >
            <option value="java">☕ Java</option>
            <option value="python">🐍 Python</option>
            <option value="c">🔵 C</option>
            <option value="cpp">🟦 C++</option>
            <option value="javascript">🟨 JavaScript</option>
          </select>

          <textarea
            className="textarea"
            rows="6"
            placeholder="Write your solution here..."
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
          />
          <button onClick={handleRunCode} className="button mb-2 w-full">
             Run Your Code
          </button>
          {output && (
            <div className="output-card">
              <strong className="text-indigo-700">Output:</strong>
              <pre className="whitespace-pre-wrap font-mono mt-2">{output}</pre>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && <p className="error-text">{error}</p>}

        {/* Generate Solutions */}
        <button onClick={handleGenerateSolutions} className="button w-full mb-4">
          ✨ View Multiple Auto-Generated Solutions
        </button>

        {/* Loading */}
        {loading && <p className="loading-text">Processing...</p>}

        {/* Solution Card with Copy Buttons */}
        {generatedSolutions.length > 0 && (
          <div className="card solution-card mt-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-indigo-700 font-semibold text-lg">
                💡 All Generated Solutions
              </h2>
              <button onClick={handleCopyAll} className="button-copy">
                📋 Copy All
              </button>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {generatedSolutions.map((sol, idx) => (
                <div key={idx} className="solution-item">
                  <div className="flex justify-between items-center">
                    <strong className="text-gray-700">Solution {idx + 1}</strong>
                    <button
                      onClick={() => handleCopySingle(sol)}
                      className="button-copy"
                    >
                      📋 Copy
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-gray-800 mt-2">
                    {sol.trim()}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back to Home Button */}
        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full button gradient-button font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
}

export default Phase3Dashboard;
