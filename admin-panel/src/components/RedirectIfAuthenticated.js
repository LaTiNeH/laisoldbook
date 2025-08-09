// src/components/RedirectIfAuthenticated.js
import React from 'react';
import { Navigate } from 'react-router-dom';

function RedirectIfAuthenticated({ children }) {
  const token = localStorage.getItem('token');

  if (token) {
    // 如果有 token，表示已登入，導向 dashboard
    return <Navigate to="/dashboard" replace />;
  }

  // 沒有 token，顯示原本的內容（例如 LoginPage）
  return children;
}

export default RedirectIfAuthenticated;