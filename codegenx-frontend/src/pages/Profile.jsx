import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/signin');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-icon">
          {user.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <h2>Welcome, {user.name}</h2>
        <p>{user.email}</p>

        <div className="profile-buttons">
          <button className="nav-btn" onClick={handleGoHome}>🏠 Home</button>
          <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
