const bcrypt = require('bcrypt');
const User = require('../models/user');

const adalahAdmin = (req) => req.baseUrl === '/admin';
const kembali = (req, res) => res.redirect(req.baseUrl + '/pengaturan');

exports.tampil = async (req, res) => {
  const profil = await User.cariId(req.session.user.id);
  res.render(adalahAdmin(req) ? 'admin/pengaturan' : 'pelanggan/pengaturan', { profil });
};

exports.simpanProfil = async (req, res) => {
  const { nama, no_hp, alamat } = req.body;
  if (!nama || !nama.trim()) {
    req.session.pesan = { tipe: 'error', teks: 'Nama tidak boleh kosong' };
    return kembali(req, res);
  }
  await User.ubahProfil(req.session.user.id, nama.trim(), no_hp, alamat);
  req.session.user.nama = nama.trim();
  req.session.pesan = { tipe: 'ok', teks: 'Profil berhasil disimpan' };
  kembali(req, res);
};

exports.ubahPassword = async (req, res) => {
  const { lama, baru, konfirmasi } = req.body;
  const u = await User.cariId(req.session.user.id);
  let teks = null;
  if (!(await bcrypt.compare(lama || '', u.password))) teks = 'Password lama salah';
  else if (!baru || baru.length < 6) teks = 'Password baru minimal 6 karakter';
  else if (baru !== konfirmasi) teks = 'Konfirmasi password tidak sama';

  if (teks) {
    req.session.pesan = { tipe: 'error', teks };
  } else {
    await User.ubahPassword(u.id, await bcrypt.hash(baru, 10));
    req.session.pesan = { tipe: 'ok', teks: 'Password berhasil diubah' };
  }
  kembali(req, res);
};