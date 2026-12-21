const bcrypt = require('bcrypt');
const db = require('./db');

(async () => {
  const email = 'admin@laptopservice.com';
  const [r] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
  if (r.length) { console.log('Admin sudah ada'); process.exit(); }
  const hash = await bcrypt.hash('admin123', 10);
  await db.query(
    "INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, 'admin')",
    ['Admin', email, hash]
  );
  console.log('Admin dibuat: ' + email + ' / admin123');
  process.exit();
})();