const db = require('../config/db');
const User = require('../models/user');
const Technician = require('../models/technician');
const Payment = require('../models/payment');
const Order = require('../models/order');

exports.dashboard = async (req, res) => {
  const [[{ n }]] = await db.query('SELECT COUNT(*) AS n FROM orders');
  const terbaru = (await Order.semua('')).slice(0, 5);
  res.render('admin/dashboard', {
    jumlahPesanan: n,
    jumlahTeknisi: await Technician.hitung(),
    totalPenjualan: await Payment.totalPenjualan(),
    terbaru
  });
};

exports.pelanggan = async (req, res) => {
  const q = (req.query.q || '').trim();
  res.render('admin/pelanggan', { daftar: await User.semuaPelanggan(q), q });
};

exports.teknisi = async (req, res) => {
  res.render('admin/teknisi', { daftar: await Technician.semua() });
};