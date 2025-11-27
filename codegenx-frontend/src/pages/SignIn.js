// src/pages/SignIn.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './FormPage.css';

const SignIn = ({ setUser }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setErrorMsg(''); // clear error when user starts typing
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (response.ok && data.user && typeof data.user === 'object') {
        setUser({ name: data.user.name, email: data.user.email });
        navigate('/profile');
      } else {
        setErrorMsg(data.message || data.error || 'Sign in failed');
      }
    } catch (error) {
      setErrorMsg('Network error or server not running');
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-box">
        <h2>
          Sign In to <span className="visible-highlight">CodeGenX</span>
        </h2>

        <form onSubmit={handleSignIn}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={credentials.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
          {errorMsg && <p className="error-message">{errorMsg}</p>}
          <button type="submit">Sign In</button>
        </form>

        <div className="auth-links">
          <p>
            <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
          </p>
          <p>
            Don’t have an account? <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
