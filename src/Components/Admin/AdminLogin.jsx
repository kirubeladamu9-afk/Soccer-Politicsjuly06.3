import { useState } from 'react';

const AdminLogin = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin(password)) {
      setPassword('');
      setError('');
    } else {
      setError('Invalid password');
      setPassword('');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-box">
        <h1>Admin Panel</h1>
        <p>Blog Management System</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="admin-btn">
            Login
          </button>
        </form>
      </div>

      <style jsx>{`
        .admin-login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%);
          position: relative;
          overflow: hidden;
        }

        .admin-login-container::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 50%;
        }

        .admin-login-container::after {
          content: '';
          position: absolute;
          bottom: -50%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 50%;
        }

        .admin-login-box {
          background: white;
          padding: 50px;
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          width: 100%;
          max-width: 420px;
          position: relative;
          z-index: 1;
        }

        .admin-login-box h1 {
          margin: 0 0 8px;
          font-size: 32px;
          font-weight: 700;
          color: #1e3c72;
          letter-spacing: -0.5px;
        }

        .admin-login-box p {
          margin: 0 0 40px;
          color: #6b7280;
          font-size: 14px;
          font-weight: 500;
        }

        .form-group {
          margin-bottom: 24px;
        }

        .form-group label {
          display: block;
          margin-bottom: 10px;
          color: #374151;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.3px;
        }

        .form-group input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          font-size: 14px;
          box-sizing: border-box;
          transition: all 0.3s ease;
          background: #f9fafb;
        }

        .form-group input:focus {
          outline: none;
          border-color: #2a5298;
          background: white;
          box-shadow: 0 0 0 4px rgba(42, 82, 152, 0.1);
        }

        .error-message {
          color: #dc2626;
          font-size: 13px;
          margin-bottom: 20px;
          text-align: center;
          font-weight: 500;
          background: #fee2e2;
          padding: 10px 12px;
          border-radius: 6px;
        }

        .admin-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
        }

        .admin-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(42, 82, 152, 0.3);
        }

        .admin-btn:active {
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
