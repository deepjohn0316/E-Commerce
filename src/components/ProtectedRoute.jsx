import React from 'react';
import { Navigate } from 'react-router-dom';
import AdminLogin from '../pages/AdminLogin';

const ProtectedRoute = ({ children }) => {
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  if (!isAdmin) {
    return <AdminLogin />;
  }

  return children;
};

export default ProtectedRoute;
