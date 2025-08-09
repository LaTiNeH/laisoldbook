const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

// 建立資料庫連線
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '0000',
  database: 'laisoldbooks',
});

// 測試資料庫連線
db.connect((err) => {
  if (err) {
    console.error('連線失敗：', err);
    return;
  }
  console.log('成功連上 MySQL 資料庫');
});

// 建立 POST API，接收訂單
app.post('/api/orders', (req, res) => {
  const { customer_name, email, book_title, quantity, total_price } = req.body;
  const sql = `INSERT INTO orders (customer_name, email, book_title, quantity, total_price) VALUES (?, ?, ?, ?, ?)`;
  db.query(sql, [customer_name, email, book_title, quantity, total_price], (err, result) => {
    if (err) {
      console.error('新增訂單失敗：', err);
      res.status(500).send('伺服器錯誤');
      return;
    }
    res.status(201).send('訂單已儲存');
  });
});

app.listen(port, () => {
  console.log(`伺服器正在執行：http://localhost:${port}`);
});
