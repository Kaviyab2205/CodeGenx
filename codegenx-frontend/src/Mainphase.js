import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaLightbulb, FaCode, FaRocket } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Mainphase() {
  const mainRef = useRef(null);

  const bgImage =
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?fit=crop&w=1400&q=80";

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.style.backgroundImage = `url(${bgImage})`;
      mainRef.current.style.backgroundSize = "cover";
      mainRef.current.style.backgroundPosition = "center";
      mainRef.current.style.transition = "none";
    }
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen w-full p-10 bg-black/70 backdrop-blur-md text-white">
      
      {/* Header */}
      <header className="text-center mb-16">
        <motion.h1
          className="text-5xl font-extrabold mb-4 text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          CodeGenX Phase
        </motion.h1>
        <motion.p
          className="text-lg text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Upload, analyze, optimize, and run your code using AI-powered tools designed to help you learn and improve.
        </motion.p>
      </header>

      {/* 3 Professional Phase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-10 mt-10">
        
        {/* Phase 1 */}
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <Link
            to="/phase1"
            className="group bg-gradient-to-br from-gray-800/80 to-gray-700/60
              p-10 rounded-3xl backdrop-blur-md border border-gray-600 shadow-lg
              hover:shadow-yellow-400/50 transition-all block"
          >
            <FaLightbulb className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h3 className="text-3xl font-semibold text-white text-center mb-2">
              Phase 1
            </h3>
            <p className="text-gray-300 text-center">
              Upload and analyze your code instantly.
            </p>
          </Link>
        </motion.div>

        {/* Phase 2 */}
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <Link
            to="/phase2"
            className="group bg-gradient-to-br from-gray-800/80 to-gray-700/60
              p-10 rounded-3xl backdrop-blur-md border border-gray-600 shadow-lg
              hover:shadow-blue-400/50 transition-all block"
          >
            <FaCode className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            <h3 className="text-3xl font-semibold text-white text-center mb-2">
              Phase 2
            </h3>
            <p className="text-gray-300 text-center">
              Get smart AI-powered suggestions and fixes.
            </p>
          </Link>
        </motion.div>

        {/* Phase 3 */}
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <Link
            to="/phase3"
            className="group bg-gradient-to-br from-gray-800/80 to-gray-700/60
              p-10 rounded-3xl backdrop-blur-md border border-gray-600 shadow-lg
              hover:shadow-pink-400/50 transition-all block"
          >
            <FaRocket className="w-16 h-16 text-pink-400 mx-auto mb-6" />
            <h3 className="text-3xl font-semibold text-white text-center mb-2">
              Phase 3
            </h3>
            <p className="text-gray-300 text-center">
              Run, test, and improve your code efficiently.
            </p>
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
