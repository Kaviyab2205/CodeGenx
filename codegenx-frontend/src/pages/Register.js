import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import './FormPage.css';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess('Registration successful! Redirecting to sign in...');
        setTimeout(() => navigate('/signin', { state: { email: formData.email } }), 2000);
      } else {
        alert(data.message || data.error || 'Registration failed');
      }
    } catch (err) {
      alert('Network error or server issue');
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-box">
        <h2>Create an Account</h2>
        {success && <p className="success-message">{success}</p>}
        <form onSubmit={handleRegister}>
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Register</button>
        </form>
        <p>
          Already have an account? <Link to="/signin">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
