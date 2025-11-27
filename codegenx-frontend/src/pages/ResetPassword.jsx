// src/pages/ResetPassword.jsx
import React, { useState } from 'react';
import './Auth.css';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  const handleReset = (e) => {
    e.preventDefault();

    if (password !== confirm) {
      setMessage('Passwords do not match');
      return;
    }

    // Simulate password reset success
    setMessage('Password successfully reset (simulated)');
    setPassword('');
    setConfirm('');
  };

  return (
    <div className="auth-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleReset}>
        <label>New Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter new password"
        />
        <label>Confirm Password</label>
        <input
          type="password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Confirm password"
        />
        <button type="submit">Reset Password</button>
      </form>
      {message && <p className="info">{message}</p>}
    </div>
  );
};

export default ResetPassword;
