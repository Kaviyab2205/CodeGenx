import React from "react";
import "./About.css";

const About = () => {
  const sections = [
    {
      title: "Who We Are",
      desc: "CodeGenX is an AI-powered code generation platform that enhances the coding experience for learners, students, and professionals. Whether you're debugging your own logic or exploring smarter alternatives, CodeGenX makes the process easier, faster, and more insightful.",
      img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      title: "What We Do",
      desc: "We validate user-submitted code with AI models, generate multiple logic-based solutions with clear explanations, provide fully-commented and clean code, and help you improve your problem-solving and coding confidence.",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      title: "Why CodeGenX?",
      desc: "Our mission is to transform coding into a guided learning journey. With GenAI and ML integration, we bring alternative approaches, insightful comments, and automated code validation — all in one platform.",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      title: "Looking Ahead",
      desc: "CodeGenX is just getting started. Future updates will include real-time feedback, interactive debugging, and a growing community of learners and contributors.",
      img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <section className="about-section">
      <div className="about-header">
        <h2>About CodeGenX</h2>
        <p>
          Revolutionizing the way developers learn, debug, and code using the
          power of AI.
        </p>
      </div>

      {sections.map((sec, index) => (
        <div
          className={`about-row ${index % 2 === 0 ? "normal" : "reverse"}`}
          key={index}
        >
          <div className="about-text">
            <h3>{sec.title}</h3>
            <p>{sec.desc}</p>
          </div>
          <div className="about-img">
            <img src={sec.img} alt={sec.title} />
          </div>
        </div>
      ))}
    </section>
  );
};

export default About;
