import React, { useState } from "react";
import axios from "axios";
import { FaMagic, FaQuestionCircle, FaHome } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Phase1.css";

function Phase1() {
  const [question, setQuestion] = useState("");
  const [solutions, setSolutions] = useState([]);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion.endsWith("?")) {
      alert("⚠️ Please enter a proper question ending with '?'");
      return;
    }

    const codePattern = /[{};<>]/;
    if (codePattern.test(trimmedQuestion)) {
      alert("⚠️ Please enter a coding question only, not program code.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/generate", {
        question: trimmedQuestion,
      });

      const rawSolutions = res.data.solutions || "";
      const splitSolutions = rawSolutions
        .split(/(?:Solution\s*\d+:)|(?:\n\d+\.\s)/)
        .filter((s) => s.trim() !== "");

      setSolutions(splitSolutions);
    } catch (err) {
      console.error(err);
      alert("Error generating solution");
    }
  };

  return (
    <div className="phase1-gradient flex items-center justify-center min-h-screen p-6">
      <div className="glass-card p-10 w-full max-w-4xl animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-center mb-6">
          <FaMagic className="text-indigo-600 text-4xl mr-3" />
          <h1 className="text-4xl font-extrabold text-gray-800 text-center">
            AI Code Generator{" "}
            <span className="text-indigo-600">Phase 1</span>
          </h1>
        </div>

        <p className="text-center text-gray-600 mb-8">
          <FaQuestionCircle className="inline text-indigo-500 mr-2" />
          Enter a coding question and let AI suggest possible solutions.
        </p>

        {/* Input */}
        <textarea
          className="w-full p-5 border-2 border-indigo-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 placeholder-gray-400 transition duration-200"
          rows="5"
          placeholder="e.g. How can I reverse a string in JavaScript?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="mt-6 w-full button gradient-button font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          <FaMagic className="mr-2" /> Generate Solutions
        </button>

        {solutions.length > 0 ? (
  <div className="mt-8 space-y-6">
    {solutions.map((sol, index) => (
      <div
        key={index}
        className="bg-white/80 backdrop-blur-md border border-indigo-400 shadow-lg rounded-2xl p-6 hover:shadow-xl transition duration-300"
      >
        {/* Solution Title */}
        <h2 className="text-xl font-bold text-indigo-700 mb-3">
         MULTIPLE LOGIC        </h2>

        {/* Solution Content */}
        <pre className="whitespace-pre-wrap font-mono solution-text">
          {sol.trim()}
        </pre>
      </div>
    ))}
  </div>
) : (
  <div className="mt-8 text-center text-gray-500 italic">
    No solutions yet. Try asking a coding question above.
  </div>
)}


        {/* Back to Home Button */}
        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full button gradient-button font-bold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300"
        >
          <FaHome className="mr-2" /> Back to Home
        </button>
      </div>
    </div>
  );
}

export default Phase1;
