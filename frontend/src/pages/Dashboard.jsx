import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const fetchDashboard = useCallback(async (token) => {
    try {
      const response = await fetch('http://localhost:3000/api/auth/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        // Token invalid or expired
        localStorage.removeItem('token');
        navigate('/login');
      }
    } catch (error) {
      console.error('Dashboard fetch error:', error);
      localStorage.removeItem('token');
      navigate('/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch user dashboard data
    fetchDashboard(token);
  }, [navigate, fetchDashboard]);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Call logout endpoint
      await fetch('http://localhost:3000/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always remove token and redirect
      localStorage.removeItem('token');
      navigate('/login');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome back, {user?.name}! 👋</h2>
          <p>Your email has been verified and you're all set.</p>
        </div>

        <div className="user-info-section">
          <h3>Account Information</h3>
          <div className="user-info-grid">
            <div className="user-info-item">
              <span className="info-label">Name:</span>
              <span className="info-value">{user?.name}</span>
            </div>
            <div className="user-info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{user?.email}</span>
            </div>
            <div className="user-info-item">
              <span className="info-label">Phone:</span>
              <span className="info-value">{user?.phone || 'Not provided'}</span>
            </div>
            <div className="user-info-item">
              <span className="info-label">Member Since:</span>
              <span className="info-value">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">✉️</div>
            <h3>Email Verified</h3>
            <p>Your email has been successfully verified</p>
          </div>

          <div className="info-card">
            <div className="info-icon">🔒</div>
            <h3>Secure Account</h3>
            <p>Your account is protected with encryption</p>
          </div>

          <div className="info-card">
            <div className="info-icon">🚀</div>
            <h3>Getting Started</h3>
            <p>Explore features and customize your profile</p>
          </div>
        </div>

        <div className="stats-section">
          <h3>Account Status</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Account Status</span>
              <span className="stat-value active">Active</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Email Status</span>
              <span className="stat-value verified">Verified</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Security</span>
              <span className="stat-value secure">Enabled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
