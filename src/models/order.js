const db = require('../config/db');

exports.buat = async (d) => {
  const [[{ n }]] = await db.query('SELECT COUNT(*) AS n FROM orders');
  const no = 'LP' + new Date().getFullYear() + String(n + 1).padStart(3, '0');
  await db.query(
    'INSERT INTO orders (no_pesanan, user_id, service_id, merk_laptop, deskripsi, foto) VALUES (?,?,?,?,?,?)',
    [no, d.user_id, d.service_id, d.merk, d.deskripsi, d.foto]
  );
  return no;
};

const dasar = `SELECT o.*, s.nama_layanan, s.harga, u.nama AS nama_pelanggan, t.nama AS nama_teknisi
  FROM orders o
  JOIN services s ON s.id = o.service_id
  JOIN users u ON u.id = o.user_id
  LEFT JOIN technicians t ON t.id = o.teknisi_id`;

exports.cariNo = async (no, userId) => {
  const [r] = await db.query(dasar + ' WHERE o.no_pesanan = ? AND o.user_id = ?', [no, userId]);
  return r[0];
};

exports.terakhir = async (userId) => {
  const [r] = await db.query(dasar + ' WHERE o.user_id = ? ORDER BY o.id DESC LIMIT 1', [userId]);
  return r[0];
};

exports.riwayat = async (userId, daftarStatus, limit, offset) => {
  let sql = dasar + ' WHERE o.user_id = ?';
  const p = [userId];
  if (daftarStatus) { sql += ' AND o.status IN (?)'; p.push(daftarStatus); }
  sql += ' ORDER BY o.id DESC LIMIT ? OFFSET ?';
  p.push(limit, offset);
  const [r] = await db.query(sql, p);
  return r;
};

exports.hitung = async (userId, daftarStatus) => {
  let sql = 'SELECT COUNT(*) AS n FROM orders WHERE user_id = ?';
  const p = [userId];
  if (daftarStatus) { sql += ' AND status IN (?)'; p.push(daftarStatus); }
  const [[{ n }]] = await db.query(sql, p);
  return n;
};

// Fungsi untuk admin
exports.semua = async (q) => {
  let sql = dasar;
  const p = [];
  if (q) {
    sql += ' WHERE o.no_pesanan LIKE ? OR u.nama LIKE ? OR s.nama_layanan LIKE ?';
    p.push('%' + q + '%', '%' + q + '%', '%' + q + '%');
  }
  sql += ' ORDER BY o.id DESC';
  const [r] = await db.query(sql, p);
  return r;
};

exports.cariId = async (id) => {
  const [r] = await db.query(dasar + ' WHERE o.id = ?', [id]);
  return r[0];
};

exports.ubahStatus = (id, status, teknisiId, estimasi) =>
  db.query(
    'UPDATE orders SET status = ?, teknisi_id = ?, estimasi_selesai = ? WHERE id = ?',
    [status, teknisiId || null, estimasi || null, id]
  );
