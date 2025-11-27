import React, { useEffect, useRef } from "react";
import { FaBrain, FaRocket, FaUsers, FaCode, FaInfinity } from "react-icons/fa";
import "./AboutCodeGenX.css";

function AboutCodeGenX() {
  const aboutRef = useRef(null);
  
  
  return (
    <div className="about-main" ref={aboutRef}>
      <div className="about-overlay">
        {/* Intro Section */}
        <section className="about-hero">
          <h1>
            About <span>CodeGenX</span>
          </h1>
          <p className="about-tagline">
            Where <strong>AI</strong> meets <strong>innovation</strong> to redefine how developers build the future.
          </p>
        </section>

        {/* Story Section */}
        <section className="about-story">
          <div className="story-text">
            <h2>🚀 Our Mission</h2>
            <p>
              CodeGenX isn’t just another coding platform — it’s your <strong>AI-powered development partner</strong>. 
              We combine intelligent automation, advanced code analysis, and a futuristic interface to help developers 
              write, debug, and scale software effortlessly.  
            </p>
            <p>
              Our goal is simple yet powerful: empower creators to turn ideas into production-level applications — 
              faster, smarter, and cleaner than ever before.
            </p>
          </div>
          <div className="story-image">
           <img src="/image/brainimg.jpg" alt="AI coding visualization" />


          </div>
        </section>

        {/* Features Section */}
        <section className="about-features">
          <h2>💡 What Makes CodeGenX Unique?</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <FaBrain className="feature-icon" />
              <h3>AI-Driven Development</h3>
              <p>
                Our system learns from millions of code patterns to generate, optimize, and debug with precision.
              </p>
            </div>
            <div className="feature-card">
              <FaRocket className="feature-icon" />
              <h3>Lightning Speed</h3>
              <p>
                Build, compile, and test within seconds — experience seamless performance and real-time responses.
              </p>
            </div>
            <div className="feature-card">
              <FaUsers className="feature-icon" />
              <h3>Collaborative Power</h3>
              <p>
                Connect with a vibrant community of coders, share logic, and explore diverse problem-solving approaches.
              </p>
            </div>
            <div className="feature-card">
              <FaInfinity className="feature-icon" />
              <h3>Infinite Possibilities</h3>
              <p>
                From algorithms to AI models, CodeGenX adapts to your goals and grows with your skills.
              </p>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="about-vision">
          <div className="vision-text">
            <h2>🌍 Our Vision</h2>
            <p>
              We envision a world where every developer, beginner or pro, can code fearlessly with AI as their 
              ultimate teammate. CodeGenX redefines what’s possible — empowering global innovation one project at a time.
            </p>
            <p>
              Together, we are crafting a coding revolution — bold, efficient, and limitless.
            </p>
          </div>
          <div className="vision-image">
           <img src="/image/phase1img.jpeg" alt="AI coding visualization" />

          </div>
        </section>

        {/* Footer */}
        <footer className="about-footer">
          <h2>✨ CodeGenX — Build the Future with Code</h2>
          <p>
            Your journey begins here. Learn, build, and innovate with next-generation AI assistance.
          </p>
          
        </footer>
      </div>
    </div>
  );
}

export default AboutCodeGenX;
