import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Main Pages
import Home from "./Home";
import KnowledgeMap from "./components/KnowledgeMap";
import AboutCodeGenX from "./components/AboutCodeGenX"; // ✅ Updated About
import Mainphase from "./Mainphase";
// Auth Pages
import Register from "./pages/Register";
import SignIn from "./pages/SignIn";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Dashboard & Phases
import Dashboard from "./Dashboard";
import Phase1 from "./Phase1";
import Phase2 from "./Phase2";
import Phase3 from "./Phase3";

// Dynamic Learning Pages
import QuestionsPage from "./QuestionsPage";
import PracticePage from "./PracticePage";

// Global Styles
import "./styles.css";

function AppContent() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  // Conditional Navbar/Footer visibility
  const hideNavbar = location.pathname === "/profile";
  const hideFooter = false;

  return (
    <div
      className="app-wrapper"
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      {/* Navbar */}
      {!hideNavbar && <Navbar />}

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <Routes>
          {/* General Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutCodeGenX />} />
          <Route path="/knowledge-map" element={<KnowledgeMap />} />
          <Route path="/mainphase" element={<Mainphase />} />

          {/* Auth Pages */}
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="/signin" element={<SignIn setUser={setUser} />} />
          <Route
            path="/profile"
            element={<Profile user={user} setUser={setUser} />}
          />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Dashboard & Phases */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/phase1" element={<Phase1 />} />
          <Route path="/phase2" element={<Phase2 />} />
          <Route path="/phase3" element={<Phase3 />} />

          {/* Dynamic Content */}
          <Route path="/questions/:topic" element={<QuestionsPage />} />
          <Route path="/practice/:topic/:qid" element={<PracticePage />} />
        </Routes>
      </main>

      {/* Footer */}
      {!hideFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
