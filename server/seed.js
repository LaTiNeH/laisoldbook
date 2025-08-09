const bcrypt = require('bcrypt');
const db = require('./db');

async function seedUser() {
  const email = 'test@example.com';
  const plainPassword = '123456'; // 使用者實際要登入的密碼
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  await db.execute(
    'INSERT INTO users (email, password) VALUES (?, ?)',
    [email, hashedPassword]
  );

  console.log('使用者建立完成');
  process.exit();
}

seedUser();
