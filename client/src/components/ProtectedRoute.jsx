import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from './Loading';

const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loading fullScreen />;
  }

  return user && user.role === 'admin' ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

export default ProtectedRoute;
