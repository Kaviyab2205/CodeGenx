import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
    
      {/* Main Footer Content */}
      <div className="footer-main">
        {/* About */}
        <div className="footer-column about">
          <h3>About CodeGenX</h3>
          <p>
            CodeGenX is your AI-powered coding companion — helping developers craft, learn, 
            and explore multiple logic solutions for programming problems.
          </p>
          <div className="social-icons">
            <a href="https://github.com" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><i className="fab fa-twitter"></i></a>
            <a href="https://discord.com" target="_blank" rel="noreferrer"><i className="fab fa-discord"></i></a>
          </div>
        </div>

        
        

        {/* Resources */}
        <div className="footer-column">
          <h4>Resources</h4>
          <Link to="/blog">Blog</Link>
          <Link to="/docs">Documentation</Link>
          <Link to="/tutorials">Tutorials</Link>
          <Link to="/faq">FAQs</Link>
        </div>

        {/* Newsletter */}
        <div className="footer-column newsletter">
          <h4>Stay in the Loop</h4>
          <p>Get coding tips, AI updates, and feature announcements straight to your inbox.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.elements.email.value;
              if (email) {
                alert(`Thanks for subscribing, ${email}!`);
                e.target.reset();
              }
            }}
          >
            <input type="email" name="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© {currentYear} CodeGenX. All rights reserved.</p>
        <div className="footer-bottom-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Use</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
