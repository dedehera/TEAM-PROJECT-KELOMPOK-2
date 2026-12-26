const db = require('../config/db');

exports.semua = async () => {
  const [r] = await db.query('SELECT * FROM technicians ORDER BY id');
  return r;
};

exports.hitung = async () => {
  const [[r]] = await db.query('SELECT COUNT(*) AS n FROM technicians');
  return r.n;
};