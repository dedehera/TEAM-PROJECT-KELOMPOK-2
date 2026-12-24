const db = require('../config/db');

exports.semua = async () => {
  const [r] = await db.query('SELECT * FROM services ORDER BY id');
  return r;
};
