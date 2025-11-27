import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import { questions, topicsData } from "./data/questions";


import "./QuestionsPage.css";

function QuestionsPage() {
  const { topic } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [attempted, setAttempted] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const [showScroll, setShowScroll] = useState(false);

  const topicKey = topic?.toLowerCase();
  const dataQuestions = questions[topicKey];
  const dataAbout = topicsData[topicKey];

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(`${topicKey}-attempted`)) || [];
    setAttempted(saved);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [topicKey]);

  const handleQuestionClick = (index) => {
    if (!attempted.includes(index)) {
      const newAttempted = [...attempted, index];
      setAttempted(newAttempted);
      localStorage.setItem(`${topicKey}-attempted`, JSON.stringify(newAttempted));
    }
    navigate(`/practice/${topic}/${index}`);
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset your progress?")) {
      setAttempted([]);
      localStorage.removeItem(`${topicKey}-attempted`);
    }
  };

  const filteredQuestions =
    dataQuestions?.filter((q) => q.toLowerCase().includes(searchTerm.toLowerCase())) || [];

  const progress = Math.round((attempted.length / (dataQuestions?.length || 1)) * 100);

  const handleScroll = () => {
    setShowScroll(window.scrollY > 300);
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!dataQuestions) {
    return (
      <div className={`questions-page ${darkMode ? "dark" : "light"}`}>
        <Link to="/" className="back-btn">⬅ Back to Dashboard</Link>
        <h2>❌ Topic not found</h2>
      </div>
    );
  }

  return (
    <div className={`questions-page ${darkMode ? "dark" : "light"}`}>
      <div className="header-top">
        <Link to="/dashboard" className="back-btn">⬅ Dashboard</Link>
      </div>

      <h1 className="topic-title">{topic.toUpperCase()}</h1>

      {/* 📚 About / Description Section */}
      <section className="about-section">
        <h2> Learn About {topic}</h2>
        <pre className="about-text">{dataAbout?.description}</pre>

        {/* 🔗 Learn More URL */}
        {dataAbout?.url && (
          <a
            href={dataAbout.url}
            target="_blank"
            rel="noopener noreferrer"
            className="learn-more-link"
          >
            🔗 Learn More about {topic}
          </a>
        )}
      </section>

      {/* 🟢 Progress Section */}
      <section className="progress-section">
        <div className="progress-circle">
          <span>{progress}%</span>
          <div className="circle">
            <div className="bar"></div>
            <div className="fill"></div>
          </div>
        </div>
        <p>
          Questions Attempted: {attempted.length} / {dataQuestions.length}
        </p>

        {/* Reset button appears only when progress < 100% */}
        {progress !== 100 && (
          <button className="reset-btn" onClick={handleReset}>
            🔄 Reset Progress
          </button>
        )}
      </section>

      {/* ❓ Questions Section */}
      <section className="questions-section">
        <h2>❓ Practice Questions</h2>
        <input
          type="text"
          placeholder="Search questions..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <ul className="question-list">
          {filteredQuestions.map((question, index) => {
            const originalIndex = dataQuestions.indexOf(question);
            const difficulty = ["Easy", "Medium", "Hard"][index % 3]; // just example labels
            return (
              <li
                key={index}
                className={`question-item ${attempted.includes(originalIndex) ? "attempted" : ""}`}
                onClick={() => handleQuestionClick(originalIndex)}
              >
                <span className={`badge ${difficulty.toLowerCase()}`}>{difficulty}</span>
                {question}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ⬆ Scroll to Top Button */}
      {showScroll && (
        <button className="scroll-top" onClick={scrollTop}>⬆</button>
      )}
    </div>
  );
}

export default QuestionsPage;
