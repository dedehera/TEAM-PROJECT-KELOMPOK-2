const Order = require('../models/order');
const Service = require('../models/service');
const Technician = require('../models/technician');

const FILTER = {
  semua: null,
  proses: ['menunggu', 'dikonfirmasi', 'proses'],
  selesai: ['selesai'],
  batal: ['batal']
};

const URUTAN = { menunggu: 0, dikonfirmasi: 1, proses: 2, selesai: 3 };

// ---------- pelanggan ----------
exports.formBaru = async (req, res, next) => {
  try {
    res.render('pelanggan/pemesanan', {
      layanan: await Service.semua(),
      data: {},
      error: null
    });
  } catch (err) { next(err); }
};

exports.simpanBaru = async (req, res, next) => {
  const { merk, service_id, deskripsi } = req.body;
  const gagal = async (error) => res.status(400).render('pelanggan/pemesanan', {
    layanan: await Service.semua(),
    data: req.body,
    error
  });

  try {
    if (!merk || !merk.trim() || !service_id || !deskripsi || !deskripsi.trim()) {
      return await gagal('Merk laptop, layanan, dan deskripsi wajib diisi');
    }

    const no = await Order.buat({
      user_id: req.session.user.id,
      service_id,
      merk: merk.trim(),
      deskripsi: deskripsi.trim(),
      foto: req.file ? req.file.filename : null
    });

    req.session.pesan = { tipe: 'ok', teks: 'Pesanan berhasil dikirim. Nomor pesanan: ' + no };
    res.redirect('/pesanan/status?no=' + encodeURIComponent(no));
  } catch (err) {
    console.error(err);
    try { await gagal('Terjadi kesalahan server'); } catch (e) { next(e); }
  }
};

exports.status = async (req, res, next) => {
  try {
    const no = (req.query.no || '').trim();
    let pesanan = null;
    let error = null;

    if (no) {
      pesanan = await Order.cariNo(no, req.session.user.id);
      if (!pesanan) error = 'Nomor pesanan tidak ditemukan';
    } else {
      pesanan = await Order.terakhir(req.session.user.id);
    }

    res.render('pelanggan/cek-status', {
      no, pesanan, error, langkah: pesanan ? (URUTAN[pesanan.status] ?? -1) : -1
    });
  } catch (err) { next(err); }
};

exports.riwayat = async (req, res, next) => {
  try {
    const filter = Object.prototype.hasOwnProperty.call(FILTER, req.query.filter)
      ? req.query.filter : 'semua';
    const halaman = Math.max(1, parseInt(req.query.hal, 10) || 1);
    const per = 5;
    const total = await Order.hitung(req.session.user.id, FILTER[filter]);
    const daftar = await Order.riwayat(
      req.session.user.id, FILTER[filter], per, (halaman - 1) * per
    );

    res.render('pelanggan/riwayat', {
      daftar, filter, halaman, totalHalaman: Math.max(1, Math.ceil(total / per))
    });
  } catch (err) { next(err); }
};

// ---------- admin ----------
exports.adminDaftar = async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    res.render('admin/pesanan', { daftar: await Order.semua(q), q });
  } catch (err) { next(err); }
};

exports.adminDetail = async (req, res, next) => {
  try {
    const pesanan = await Order.cariId(req.params.id);
    if (!pesanan) return res.status(404).render('404');
    res.render('admin/pesanan-detail', {
      pesanan, teknisi: await Technician.semua()
    });
  } catch (err) { next(err); }
};

exports.adminUbah = async (req, res, next) => {
  try {
    const { status, teknisi_id, estimasi } = req.body;
    const valid = ['menunggu', 'dikonfirmasi', 'proses', 'selesai', 'batal'];

    if (!valid.includes(status)) {
      req.session.pesan = { tipe: 'error', teks: 'Status tidak valid' };
      return res.redirect('/admin/pesanan/' + req.params.id);
    }

    await Order.ubahStatus(req.params.id, status, teknisi_id, estimasi);
    req.session.pesan = { tipe: 'ok', teks: 'Perubahan berhasil disimpan' };
    res.redirect('/admin/pesanan/' + req.params.id);
  } catch (err) { next(err); }
};
