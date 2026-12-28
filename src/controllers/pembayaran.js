const Payment = require('../models/payment');

// ---------- pelanggan ----------
exports.form = async (req, res) => {
  const no = (req.query.no || '').trim();
  let pesanan, error = null;
  if (no) {
    pesanan = await Payment.cariPesanan(no, req.session.user.id);
    if (!pesanan) error = 'Nomor pesanan tidak ditemukan';
  } else {
    pesanan = await Payment.terakhirSelesai(req.session.user.id);
  }
  const bayar = pesanan ? await Payment.cariByOrder(pesanan.id) : null;
  res.render('pelanggan/pembayaran', { no, pesanan, bayar, error });
};

exports.konfirmasi = async (req, res) => {
  const { no, metode } = req.body;
  const pesanan = await Payment.cariPesanan(no, req.session.user.id);
  const gagal = (teks) => {
    req.session.pesan = { tipe: 'error', teks };
    res.redirect('/pembayaran?no=' + encodeURIComponent(no || ''));
  };
  if (!pesanan) return gagal('Pesanan tidak ditemukan');
  if (pesanan.status !== 'selesai') return gagal('Pembayaran hanya bisa dilakukan setelah servis selesai');
  if (!['transfer', 'ewallet', 'qris'].includes(metode)) return gagal('Pilih metode pembayaran');
  if (await Payment.cariByOrder(pesanan.id)) return gagal('Pesanan ini sudah dibayar');
  await Payment.buat(pesanan.id, metode, pesanan.harga);
  req.session.pesan = { tipe: 'ok', teks: 'Pembayaran dikirim, menunggu verifikasi admin' };
  res.redirect('/pembayaran?no=' + pesanan.no_pesanan);
};

// ---------- admin ----------
exports.adminDaftar = async (req, res) => {
  res.render('admin/pembayaran', { daftar: await Payment.semua() });
};

exports.adminVerifikasi = async (req, res) => {
  const status = req.body.status === 'ditolak' ? 'ditolak' : 'berhasil';
  await Payment.setStatus(req.params.id, status);
  req.session.pesan = { tipe: 'ok', teks: 'Status pembayaran diperbarui' };
  res.redirect('/admin/pembayaran');
};