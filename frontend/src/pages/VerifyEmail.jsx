import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './Auth.css';

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/auth/verify/${token}`);
        
        // Handle both JSON and text responses
        const contentType = response.headers.get('content-type');
        let data;
        
        if (contentType && contentType.includes('application/json')) {
          data = await response.json();
        } else {
          data = await response.text();
        }

        if (response.ok) {
          setStatus('success');
          setMessage(typeof data === 'string' ? data : 'Email verified successfully! You can now login to your account.');
          
          // Redirect to login after 3 seconds
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        } else {
          setStatus('error');
          setMessage(typeof data === 'string' ? data : (data.message || 'Verification failed. The link may be invalid or expired.'));
        }
      } catch (error) {
        setStatus('error');
        setMessage('Network error. Please try again later.');
        console.error('Verification error:', error);
      }
    };

    verifyEmail();
  }, [token, navigate]);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Email Verification</h1>
        </div>

        <div className="verification-content">
          {status === 'verifying' && (
            <div className="verification-status">
              <div className="spinner"></div>
              <p>Verifying your email address...</p>
            </div>
          )}

          {status === 'success' && (
            <div className="verification-status success">
              <div className="icon success-icon">✓</div>
              <h2>Verification Successful!</h2>
              <p>{message}</p>
              <p className="redirect-text">Redirecting to login page...</p>
            </div>
          )}

          {status === 'error' && (
            <div className="verification-status error">
              <div className="icon error-icon">✗</div>
              <h2>Verification Failed</h2>
              <p>{message}</p>
              <div className="action-buttons">
                <Link to="/login" className="btn-secondary">Go to Login</Link>
                <Link to="/signup" className="btn-primary">Sign Up Again</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
