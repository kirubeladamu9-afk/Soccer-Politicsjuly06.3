import { useState, useEffect } from 'react';
import AdminBlogDashboard from '../Components/Admin/AdminBlogDashboard';
import AdminLogin from '../Components/Admin/AdminLogin';

const AdminBlogPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (password) => {
    if (password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
  };

  return (
    <div>
      {isAuthenticated ? (
        <AdminBlogDashboard onLogout={handleLogout} />
      ) : (
        <AdminLogin onLogin={handleLogin} />
      )}
    </div>
  );
};

export default AdminBlogPage;
