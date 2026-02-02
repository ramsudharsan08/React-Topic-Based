import React from 'react'
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({allowedRoles ,children}) {
    const {isAuthenticated, role} = useSelector((state) => state.user);

    if(!isAuthenticated) return <Navigate to="/" replace/>
    if (!allowedRoles.includes(role)) return <p>Access Denied</p>
  return children;
}
