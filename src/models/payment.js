const db = require('../config/db');

exports.cariPesanan = async (no, userId) => {
  const [r] = await db.query(
    `SELECT o.*, s.nama_layanan, s.harga FROM orders o
     JOIN services s ON s.id = o.service_id
     WHERE o.no_pesanan = ? AND o.user_id = ?`, [no, userId]);
  return r[0];
};

exports.terakhirSelesai = async (userId) => {
  const [r] = await db.query(
    `SELECT o.*, s.nama_layanan, s.harga FROM orders o
     JOIN services s ON s.id = o.service_id
     WHERE o.user_id = ? AND o.status = 'selesai'
     ORDER BY o.id DESC LIMIT 1`, [userId]);
  return r[0];
};

exports.cariByOrder = async (orderId) => {
  const [r] = await db.query('SELECT * FROM payments WHERE order_id = ? ORDER BY id DESC LIMIT 1', [orderId]);
  return r[0];
};

exports.buat = (orderId, metode, nominal) =>
  db.query('INSERT INTO payments (order_id, metode, nominal) VALUES (?,?,?)', [orderId, metode, nominal]);

exports.semua = async () => {
  const [r] = await db.query(
    `SELECT p.*, o.no_pesanan FROM payments p
     JOIN orders o ON o.id = p.order_id ORDER BY p.id DESC`);
  return r;
};

exports.setStatus = (id, status) =>
  db.query('UPDATE payments SET status = ? WHERE id = ?', [status, id]);

exports.totalPenjualan = async () => {
  const [[r]] = await db.query("SELECT COALESCE(SUM(nominal),0) AS total FROM payments WHERE status = 'berhasil'");
  return r.total;
};