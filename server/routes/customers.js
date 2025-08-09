const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'your-secret-key'; // ⛔ 建議改成從 .env 讀取

// ✅ 顧客註冊
router.post('/customers/register', async (req, res) => {
  const { name, email, password, phone, address } = req.body;

  try {
    // 檢查是否已存在
    const [existing] = await db.execute('SELECT * FROM customers WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: '此 Email 已被註冊' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.execute(
      'INSERT INTO customers (name, email, password, phone, address) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, phone, address]
    );

    res.status(201).json({ message: '註冊成功' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '註冊失敗' });
  }
});

// ✅ 顧客登入
router.post('/customers/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.execute('SELECT * FROM customers WHERE email = ?', [email]);
    const user = rows[0];

    if (!user) {
      return res.status(401).json({ message: '使用者不存在' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: '密碼錯誤' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({ message: '登入成功', token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '登入失敗' });
  }
});

// ✅ 後台：取得所有顧客
router.get('/customers', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT id, name, email, phone, address, created_at FROM customers');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '伺服器錯誤' });
  }
});

// ✅ 後台：新增顧客（管理員用，無密碼）
router.post('/customers', async (req, res) => {
  const { name, email, phone, address } = req.body;

  try {
    await db.execute(
      'INSERT INTO customers (name, email, phone, address, password) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, address, await bcrypt.hash('default123', 10)] // 預設密碼
    );
    res.status(201).json({ message: '顧客新增成功（預設密碼為 default123）' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '新增失敗' });
  }
});

// ✅ 查詢單一顧客
router.get('/customers/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await db.execute('SELECT id, name, email, phone, address FROM customers WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: '顧客不存在' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '伺服器錯誤' });
  }
});

// ✅ 修改顧客資料（不含密碼）
router.put('/customers/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, address } = req.body;

  try {
    await db.execute(
      'UPDATE customers SET name = ?, email = ?, phone = ?, address = ? WHERE id = ?',
      [name, email, phone, address, id]
    );
    res.json({ message: '顧客資料已更新' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '更新失敗' });
  }
});

// ✅ 刪除顧客
router.delete('/customers/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await db.execute('DELETE FROM customers WHERE id = ?', [id]);
    res.json({ message: '顧客已刪除' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '刪除失敗' });
  }
});

module.exports = router;
