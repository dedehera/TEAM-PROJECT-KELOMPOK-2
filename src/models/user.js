const db = require('../config/db');

exports.cariEmail = async (email) => {
  const [r] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return r[0];
};

exports.cariId = async (id) => {
  const [r] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
  return r[0];
};

exports.buat = (nama, email, hash) =>
  db.query("INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, 'pelanggan')", [nama, email, hash]);

exports.ubahProfil = (id, nama, no_hp, alamat) =>
  db.query('UPDATE users SET nama = ?, no_hp = ?, alamat = ? WHERE id = ?', [nama, no_hp, alamat, id]);

exports.ubahPassword = (id, hash) =>
  db.query('UPDATE users SET password = ? WHERE id = ?', [hash, id]);

const crypto = require('crypto');

exports.buatTokenReset = async (userId) => {
  const token = crypto.randomBytes(24).toString('hex');
  await db.query('DELETE FROM reset_password WHERE user_id = ?', [userId]);
  await db.query(
    'INSERT INTO reset_password (user_id, token, kadaluarsa) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 15 MINUTE))',
    [userId, token]
  );
  return token;
};

exports.cariToken = async (token) => {
  const [r] = await db.query(
    'SELECT * FROM reset_password WHERE token = ? AND kadaluarsa > NOW()',
    [token]
  );
  return r[0];
};

exports.hapusToken = (token) =>
  db.query('DELETE FROM reset_password WHERE token = ?', [token]);

exports.semuaPelanggan = async (q) => {
  let sql = "SELECT id, nama, email, no_hp FROM users WHERE role = 'pelanggan'";
  const p = [];
  if (q) { sql += ' AND (nama LIKE ? OR email LIKE ?)'; p.push('%' + q + '%', '%' + q + '%'); }
  const [r] = await db.query(sql + ' ORDER BY id', p);
  return r;
};