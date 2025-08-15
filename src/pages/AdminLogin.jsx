import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // In a real application, you would fetch admin users from a database
  const adminUsers = [
    { username: 'admin', password: 'password123' },
    { username: 'superadmin', password: 'superpassword' },
    { username: 'newadmin', password: 'newpassword' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = adminUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      console.log('Attempted login with:', { username, password });
      alert('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="admin-login-container">
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;
