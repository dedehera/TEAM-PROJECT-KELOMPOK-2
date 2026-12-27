const Service = require('../models/service');

// ---------- pelanggan ----------
exports.pelanggan = async (req, res) => {
  res.render('pelanggan/layanan', { layanan: await Service.semua() });
};
exports.dashboard = (req, res) => res.render('pelanggan/dashboard');

// ---------- admin ----------
exports.adminDaftar = async (req, res) => {
  res.render('admin/layanan', { daftar: await Service.semua() });
};

exports.formTambah = (req, res) => {
  res.render('admin/layanan-form', { judul: 'Tambah Layanan', aksi: '/admin/layanan/tambah', data: {}, error: null });
};

exports.simpanTambah = async (req, res) => {
  const nama = (req.body.nama || '').trim();
  const harga = parseInt(req.body.harga, 10);
  if (!nama || !(harga > 0)) {
    return res.render('admin/layanan-form', {
      judul: 'Tambah Layanan', aksi: '/admin/layanan/tambah', data: req.body,
      error: 'Nama dan harga (angka lebih dari 0) wajib diisi'
    });
  }
  await Service.tambah(nama, harga);
  req.session.pesan = { tipe: 'ok', teks: 'Layanan berhasil ditambahkan' };
  res.redirect('/admin/layanan');
};

exports.formEdit = async (req, res) => {
  const l = await Service.cariId(req.params.id);
  if (!l) return res.status(404).render('404');
  res.render('admin/layanan-form', {
    judul: 'Edit Layanan', aksi: '/admin/layanan/' + l.id + '/edit',
    data: { nama: l.nama_layanan, harga: l.harga }, error: null
  });
};

exports.simpanEdit = async (req, res) => {
  const nama = (req.body.nama || '').trim();
  const harga = parseInt(req.body.harga, 10);
  if (!nama || !(harga > 0)) {
    return res.render('admin/layanan-form', {
      judul: 'Edit Layanan', aksi: '/admin/layanan/' + req.params.id + '/edit', data: req.body,
      error: 'Nama dan harga (angka lebih dari 0) wajib diisi'
    });
  }
  await Service.ubah(req.params.id, nama, harga);
  req.session.pesan = { tipe: 'ok', teks: 'Layanan berhasil diubah' };
  res.redirect('/admin/layanan');
};

exports.hapus = async (req, res) => {
  try {
    await Service.hapus(req.params.id);
    req.session.pesan = { tipe: 'ok', teks: 'Layanan berhasil dihapus' };
  } catch (err) {
    req.session.pesan = { tipe: 'error', teks: 'Layanan tidak bisa dihapus karena sudah dipakai pada pesanan' };
  }
  res.redirect('/admin/layanan');
};