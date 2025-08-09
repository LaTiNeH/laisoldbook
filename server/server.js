const express = require('express');
const cors = require('cors');
const app = express();

// ✅ 中介軟體：順序要正確！
app.use(cors());
app.use(express.json()); // ⭐️ 讓你能接收 JSON 格式的 req.body

// ✅ 路由們：掛在 middleware 之後
const loginRoute = require('./index');
const customerRoutes = require('./routes/customers');

app.use('/api', loginRoute);         // /api/login
app.use('/api', customerRoutes);     // /api/customers

// ✅ 啟動伺服器
app.listen(3001, () => {
  console.log('✅ Server is running at http://localhost:3001');
});
