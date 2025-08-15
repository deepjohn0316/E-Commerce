import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  login,
  register,
  googleLogin,
  resetPassword,
} from '../services/authService';
import './Login.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleMode = () => setIsLogin(!isLogin);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { firstName, lastName, email, password, confirmPassword } = formData;

    try {
      if (isLogin) {
        const { user, userData } = await login(email, password);
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userId', user.uid);
        localStorage.setItem('role', userData?.role || 'user');
        alert('Login successful!');
        if (userData?.role === 'admin') {
          localStorage.setItem('isAdmin', 'true');
          navigate('/admin');
        } else {
          navigate(from, { replace: true });
        }
      } else {
        if (password !== confirmPassword) {
          alert('Passwords do not match');
          return;
        }
        await register(email, password, firstName, lastName);
        localStorage.setItem('isAuthenticated', 'true');
        alert('Account created!');
        navigate(from, { replace: true });
      }
    } catch (err) {
      if (err.code === 'auth/invalid-credential') {
        alert('Invalid email or password. Please try again.');
      } else {
        alert(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { user, userData } = await googleLogin();
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userId', user.uid);
      localStorage.setItem('role', userData.role || 'user');
      navigate(userData.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleResetPassword = async () => {
    const email = prompt('Enter your registered email for password reset:');
    if (email) {
      try {
        await resetPassword(email);
        alert('Password reset link sent. Check your email.');
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="login-container">
      <h2>{isLogin ? 'Login to your account' : 'Create a new account'}</h2>

      <form onSubmit={handleSubmit} className="login-form">
        {!isLogin && (
          <>
            <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} required />
            <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} required />
          </>
        )}

        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />

        <div className="password-input-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {!isLogin && (
          <div className="password-input-wrapper">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />
            <span className="eye-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>

      {isLogin && (
        <p className="reset-password" onClick={handleResetPassword}>
          Forgot Password?
        </p>
      )}

      <p className="toggle-text" onClick={toggleMode}>
        {isLogin ? "Don't have an account? Create one" : "Already have an account? Login"}
      </p>

      <hr />
      <button className="google-btn" onClick={handleGoogleLogin}>Continue with Google</button>
    </div>
  );
};

export default Login;
