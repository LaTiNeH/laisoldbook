// src/App.js
import React, { useState } from 'react';

function App() {
  const [tab, setTab] = useState('home'); // home, login, register, order

  const books = [
    { id: 1, title: 'React 入門', price: 390 },
    { id: 2, title: 'Node.js 開發', price: 420 },
    { id: 3, title: 'JavaScript 深入', price: 450 }
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>書店首頁</h1>

      {/* 分頁按鈕 */}
      <nav style={{ marginBottom: '1rem' }}>
        <button onClick={() => setTab('login')}>登入</button>
        <button onClick={() => setTab('register')}>註冊</button>
        <button onClick={() => setTab('order')}>訂單</button>
        <button onClick={() => setTab('home')}>商品</button>
      </nav>

      {/* 內容切換 */}
      {tab === 'login' && <Login />}
      {tab === 'register' && <Register />}
      {tab === 'order' && <OrderForm />}
      {tab === 'home' && (
        <div>
          <h2>書籍商品</h2>
          <ul>
            {books.map(book => (
              <li key={book.id}>
                {book.title} - {book.price} 元
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// 登入頁面
function Login() {
  return (
    <div>
      <h2>登入</h2>
      <form>
        <div>
          <label>Email：</label>
          <input type="email" required />
        </div>
        <div>
          <label>密碼：</label>
          <input type="password" required />
        </div>
        <button type="submit">登入</button>
      </form>
    </div>
  );
}

// 註冊頁面
function Register() {
  return (
    <div>
      <h2>註冊</h2>
      <form>
        <div>
          <label>姓名：</label>
          <input type="text" required />
        </div>
        <div>
          <label>Email：</label>
          <input type="email" required />
        </div>
        <div>
          <label>密碼：</label>
          <input type="password" required />
        </div>
        <div>
          <label>電話：</label>
          <input type="text" />
        </div>
        <button type="submit">註冊</button>
      </form>
    </div>
  );
}

// 訂單頁面
function OrderForm() {
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    book_title: '',
    quantity: 1,
    total_price: 0
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedData = {
      ...formData,
      [name]: name === 'quantity' ? parseInt(value) : value,
    };
    updatedData.total_price = updatedData.quantity * 390;
    setFormData(updatedData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3001/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert('訂單送出成功！');
      } else {
        alert('送出失敗');
      }
    } catch (err) {
      alert('錯誤：' + err.message);
    }
  };

  return (
    <div>
      <h2>訂購表單</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>姓名：</label>
          <input type="text" name="customer_name" value={formData.customer_name} onChange={handleChange} required />
        </div>
        <div>
          <label>Email：</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label>書名：</label>
          <input type="text" name="book_title" value={formData.book_title} onChange={handleChange} required />
        </div>
        <div>
          <label>數量：</label>
          <input type="number" name="quantity" min="1" value={formData.quantity} onChange={handleChange} />
        </div>
        <div>
          <label>總金額：{formData.total_price} 元</label>
        </div>
        <button type="submit">送出訂單</button>
      </form>
    </div>
  );
}

export default App;
