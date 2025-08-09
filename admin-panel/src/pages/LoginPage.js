import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // ✅ 初始化 router 導向功能
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3001/api/login', {
        email,
        password,
      });
      localStorage.setItem('token', response.data.token);
      setMessage('✅ 登入成功！');
      console.log('登入成功:', response.data);
      navigate('/dashboard');
    } catch (error) {
      console.error('登入失敗:', error.response?.data?.message || error.message);
      setMessage('❌ 登入失敗：' + (error.response?.data?.message || '伺服器錯誤'));
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>登入頁面</h1>
      <form onSubmit={handleLogin}>
        <div>
          <label>信箱：</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>密碼：</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">登入</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default LoginPage;
