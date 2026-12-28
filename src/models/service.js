const db = require('../config/db');

exports.semua = async () => {
  const [r] = await db.query('SELECT * FROM services ORDER BY id');
  return r;
};
exports.cariId = async (id) => {
  const [r] = await db.query('SELECT * FROM services WHERE id = ?', [id]);
  return r[0];
};
exports.tambah = (nama, harga) =>
  db.query('INSERT INTO services (nama_layanan, harga) VALUES (?, ?)', [nama, harga]);
exports.ubah = (id, nama, harga) =>
  db.query('UPDATE services SET nama_layanan = ?, harga = ? WHERE id = ?', [nama, harga, id]);
exports.hapus = (id) => db.query('DELETE FROM services WHERE id = ?', [id]);