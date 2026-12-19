const db = require('../config/db');

exports.cariEmail = async (email) => {
  const [r] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return r[0];
};

exports.buat = (nama, email, hash) =>
  db.query("INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, 'pelanggan')", [nama, email, hash]);