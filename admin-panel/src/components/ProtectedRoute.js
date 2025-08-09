// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; // 修正為命名導入

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  if (!token) {
    // 沒有 token，就導回 login 頁面
    return <Navigate to="/login" replace />;
  }

  try {
    const decodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000; // 當前時間（秒）

    if (decodedToken.exp < currentTime) {
      // token 已過期，清除並導回 login 頁面
      localStorage.removeItem('token');
      return <Navigate to="/login" replace />;
    }
  } catch (error) {
    // token 格式無效，清除並導回 login 頁面
    localStorage.removeItem('token');
    return <Navigate to="/login" replace />;
  }

  // token 有效，顯示原本的內容
  return children;
}

export default ProtectedRoute;