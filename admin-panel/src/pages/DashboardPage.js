// src/pages/DashboardPage.js
import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

function DashboardPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ padding: '2rem' }}>
      {/* 導航菜單 */}
      <nav style={{ marginBottom: '1rem' }}>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '1rem' }}>
          <li>
            <NavLink
              to="members"
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? 'blue' : 'black',
              })}
            >
              會員信息
            </NavLink>
          </li>
          <li>
            <NavLink
              to="products"
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? 'blue' : 'black',
              })}
            >
              商品信息
            </NavLink>
          </li>
          <li>
            <NavLink
              to="orders"
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? 'blue' : 'black',
              })}
            >
              訂單信息
            </NavLink>
          </li>
          <li>
            <NavLink
              to="admins"
              style={({ isActive }) => ({
                textDecoration: isActive ? 'underline' : 'none',
                color: isActive ? 'blue' : 'black',
              })}
            >
              管理員信息
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* 顯示子頁面內容 */}
      <Outlet />

      {/* 登出按鈕 */}
      <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', marginTop: '1rem' }}>
        登出
      </button>
    </div>
  );
}

export default DashboardPage;