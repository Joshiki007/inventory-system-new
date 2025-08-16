import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, role, allowedRoles }) {
  if (!allowedRoles.includes(role)) return <Navigate to="/login" />;
  return children;
}
