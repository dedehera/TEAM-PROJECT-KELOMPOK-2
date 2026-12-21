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