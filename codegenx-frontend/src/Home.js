import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaCode, FaLightbulb, FaRocket, FaThLarge } from "react-icons/fa";
import "./Home.css";

function Home() {
  const homeRef = useRef(null);

  const bgImage =
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?fit=crop&w=1400&q=80";

  useEffect(() => {
    if (homeRef.current) {
      homeRef.current.style.backgroundImage = `url(${bgImage})`;
      homeRef.current.style.transition = "none";
    }
  }, []);

  const platforms = [
    { name: "LeetCode", desc: "Practice coding challenges & DSA problems.", link: "/leetcode" },
    { name: "HackerRank", desc: "Solve real-world coding problems.", link: "/hackerrank" },
    { name: "Codeforces", desc: "Competitive programming contests & practice.", link: "/codeforces" },
    { name: "CodeChef", desc: "Enhance your coding skills daily.", link: "/codechef" },
  ];

  return (
    <div className="home-main" ref={homeRef}>
      <div className="container">
        {/* Hero Section */}
        <div className="hero">
          <h1 className="hero-title">
            <span>CodeGenX</span> — AI that builds with you
          </h1>
          <p className="hero-desc">Smarter coding. Faster development. Instant growth.</p>
        </div>

        {/* Feature Counters */}
        <div className="counters">
          <div className="counter-card">
            <h2>1200+</h2>
            <p>Errors Fixed</p>
          </div>
          <div className="counter-card">
            <h2>500+</h2>
            <p>Active Learners</p>
          </div>
          <div className="counter-card">
            <h2>200+</h2>
            <p>Practice Challenges</p>
          </div>
        </div>

        {/* Phase Cards */}
        <div className="card-group">
          <Link to="/" className="phase-card">
            <FaLightbulb className="phase-icon" />
            <h3>Phase 1</h3>
            <p>Upload and analyze your code instantly.</p>
          </Link>

          <Link to="/" className="phase-card">
            <FaCode className="phase-icon" />
            <h3>Phase 2</h3>
            <p>Get smart suggestions and fixes.</p>
          </Link>

          <Link to="/" className="phase-card">
            <FaRocket className="phase-icon" />
            <h3>Phase 3</h3>
            <p>Run, test and improve your code.</p>
          </Link>

          
        </div>

        {/* CTA Buttons */}
        <div className="cta-group">
          <Link to="/mainphase" className="cta-btn start">
            Start Coding →
          </Link>
          <Link to="/dashboard" className="cta-btn explore">
            Explore Practice
          </Link>
        </div>

        {/* Platforms Section */}
        <div className="platforms-section">
          <h2>Popular Coding Platforms</h2>
          <p>Access a variety of coding challenges & competitions:</p>
          <div className="platform-cards">
            {platforms.map((platform, idx) => (
              <Link to={platform.link} key={idx} className="platform-card">
                <h3>{platform.name}</h3>
                <p>{platform.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Top CTA Section */}
        <div className="footer-cta">
          <h2>🚀 Level Up Your Coding with CodeGenX</h2>
          <p>Generate smarter code, explore multiple logic paths, and boost productivity.</p>
          <Link to="/mainphase" className="cta-btn">Join Now</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
