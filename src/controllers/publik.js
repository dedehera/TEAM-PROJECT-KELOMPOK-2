const Service = require('../models/service');

exports.beranda = (req, res) => res.render('publik/beranda');
exports.tentang = (req, res) => res.render('publik/tentang');
exports.kontak = (req, res) => res.render('publik/kontak');
exports.layanan = async (req, res) => {
  res.render('publik/layanan', { layanan: await Service.semua() });
};