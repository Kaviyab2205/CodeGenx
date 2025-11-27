import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const platforms = [
    { icon: '🔥', name: 'LeetCode' },
    { icon: '💡', name: 'GeeksforGeeks' },
    { icon: '🚀', name: 'Codeforces' },
    { icon: '🎯', name: 'HackerRank' },
    { icon: '🏆', name: 'CodeChef' },
    { icon: '🌍', name: 'TopCoder' },
    { icon: '🧠', name: 'AtCoder' },
    { icon: '👨‍💻', name: 'Coding Ninjas' },
    { icon: '📘', name: 'InterviewBit' },
    { icon: '🛸', name: 'Exercism' },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>
          Welcome to <span className="brand">CodeGenX</span>
        </h1>
        <p>The Smart Code Generation and Testing Platform</p>
        <Link to="/signin">
          <button className="get-started-btn">Get Started</button>
        </Link>
      </section>

      {/* Language Selection */}
      <div className="language-buttons">
        <button className="lang-btn"><span>Java</span></button>
        <button className="lang-btn"><span>Python</span></button>
        <button className="lang-btn"><span>C</span></button>
        <button className="lang-btn"><span>C++</span></button>
        <button className="lang-btn"><span>JavaScript</span></button>
      </div>

      {/* Popular Platforms */}
      <section className="platform-section">
        <h2><span className="highlight">POPULAR CODING PLATFORMS</span></h2><br />
        <div className="platform-card-grid">
          {platforms.map((platform, index) => (
            <div className="platform-card" key={index}>
              <div className="platform-icon">{platform.icon}</div>
              <div className="platform-name">{platform.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Features Section (Second UI) */}
      <section className="features-section">
        <div className="features-left">
          <div className="feature-card">
            <h3>➕ AI Code Assistant</h3>
            <p>Generate code in Java, Python, and C++ with AI</p>
          </div>
          <div className="feature-card">
            <h3>⚡ One-Click Testing</h3>
            <p>Run and test your code instantly</p>
          </div>
          <div className="feature-card">
            <h3>📊 Progress Tracker</h3>
            <p>Monitor your coding activity and streaks</p>
          </div>
        </div>

        <div className="features-right">
          <div className="code-snippet">
            <pre>
{`def fibonacci(n):
  if n == 0:
    return 0
  elif n == 1:
    return 1
  else:
    return fibonacci(n-1) + fibonacci(n-2)`}
            </pre>
          </div>
          <div className="leaderboard">
            <h3>🏆 Leaderboard</h3>
            <ul>
              <li>🥇 user123</li>
              <li>🥈 dev_guru</li>
              <li>🥉 coder42</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 🚀 Coding Journey Section */}
      <section className="journey-section">
        <h2>Your Coding Journey</h2>
        <div className="journey-steps">
          <div className="step">📘 Learn</div>
          <div className="step">💻 Practice</div>
          <div className="step">✅ Test</div>
          <div className="step">🏆 Achieve</div>
        </div>
      </section>
    </div>
  );
};

export default Home;
