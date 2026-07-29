import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './admin.css';

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@nitjsr.ac.in' && password === 'admin123') {
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="container login-page d-flex align-items-center justify-content-center vh-100">
      <div className="card p-4 shadow-lg" style={{ maxWidth: '400px', width: '100%' }}>
        <h3 className="text-center mb-3 text-maroon">Admin Login</h3>
        <form onSubmit={handleLogin}>
          <div className="form-group mb-3">
            <label>Email:</label>
            <input type="email" className="form-control" required onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group mb-4">
            <label>Password:</label>
            <input type="password" className="form-control" required onChange={(e) => setPassword(e.target.value)} />
          </div>
        <button type="submit" className="custom-login-btn">Login</button>

        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
