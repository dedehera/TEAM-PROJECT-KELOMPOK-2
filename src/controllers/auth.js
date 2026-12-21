const bcrypt = require('bcrypt');
const User = require('../models/user');

exports.formLogin = (req, res) => {
  if (req.session.user) {
    return res.redirect(req.session.user.role === 'admin' ? '/admin/dashboard' : '/pelanggan/dashboard');
  }
  res.render('auth/login', { error: null, email: '', sukses: req.query.daftar === 'ok' || req.query.reset === 'ok' });
};

exports.prosesLogin = async (req, res) => {
  const email = (req.body.email || '').trim();
  const password = req.body.password || '';
  try {
    const u = await User.cariEmail(email);
    if (!u || !(await bcrypt.compare(password, u.password))) {
      return res.render('auth/login', { error: 'Email atau password salah', email, sukses: false });
    }
    req.session.user = { id: u.id, nama: u.nama, email: u.email, role: u.role };
    if (req.body.ingat) req.session.cookie.maxAge = 7 * 24 * 60 * 60 * 1000;
    res.redirect(u.role === 'admin' ? '/admin/dashboard' : '/pelanggan/dashboard');
  } catch (err) {
    console.error(err);
    res.render('auth/login', { error: 'Terjadi kesalahan server', email, sukses: false });
  }
};

exports.formDaftar = (req, res) => {
  res.render('auth/daftar', { error: null, data: {} });
};

exports.prosesDaftar = async (req, res) => {
  const { nama, email, password, konfirmasi } = req.body;
  const data = { nama, email };
  const gagal = (error) => res.render('auth/daftar', { error, data });
  try {
    if (!nama || !email || !password) return gagal('Semua kolom wajib diisi');
    if (password.length < 6) return gagal('Password minimal 6 karakter');
    if (password !== konfirmasi) return gagal('Konfirmasi password tidak sama');
    if (await User.cariEmail(email.trim())) return gagal('Email sudah terdaftar');
    await User.buat(nama.trim(), email.trim(), await bcrypt.hash(password, 10));
    res.redirect('/login?daftar=ok');
  } catch (err) {
    console.error(err);
    gagal('Terjadi kesalahan server');
  }
};

exports.formLoginAdmin = (req, res) => {
  res.render('auth/login-admin', { error: null, email: '' });
};

exports.prosesLoginAdmin = async (req, res) => {
  const email = (req.body.email || '').trim();
  const password = req.body.password || '';
  try {
    const u = await User.cariEmail(email);
    if (!u || u.role !== 'admin' || !(await bcrypt.compare(password, u.password))) {
      return res.render('auth/login-admin', { error: 'Email atau password salah', email });
    }
    req.session.user = { id: u.id, nama: u.nama, email: u.email, role: u.role };
    res.redirect('/admin/dashboard');
  } catch (err) {
    console.error(err);
    res.render('auth/login-admin', { error: 'Terjadi kesalahan server', email });
  }
};

exports.formLupa = (req, res) => {
  res.render('auth/lupa', { error: null, link: null });
};

exports.prosesLupa = async (req, res) => {
  const email = (req.body.email || '').trim();
  try {
    const u = await User.cariEmail(email);
    if (!u) return res.render('auth/lupa', { error: 'Email tidak terdaftar', link: null });
    const token = await User.buatTokenReset(u.id);
    const link = req.protocol + '://' + req.get('host') + '/reset/' + token;
    console.log('LINK RESET PASSWORD untuk ' + email + ': ' + link);
    res.render('auth/lupa', { error: null, link });
  } catch (err) {
    console.error(err);
    res.render('auth/lupa', { error: 'Terjadi kesalahan server', link: null });
  }
};

exports.formReset = async (req, res) => {
  const t = await User.cariToken(req.params.token);
  if (!t) return res.render('auth/reset', { error: 'Link tidak valid atau sudah kedaluwarsa', valid: false, token: '' });
  res.render('auth/reset', { error: null, valid: true, token: req.params.token });
};

exports.prosesReset = async (req, res) => {
  const { baru, konfirmasi } = req.body;
  const token = req.params.token;
  const t = await User.cariToken(token);
  const gagal = (error) => res.render('auth/reset', { error, valid: !!t, token });
  try {
    if (!t) return gagal('Link tidak valid atau sudah kedaluwarsa');
    if (!baru || baru.length < 6) return gagal('Password minimal 6 karakter');
    if (baru !== konfirmasi) return gagal('Konfirmasi password tidak sama');
    await User.ubahPassword(t.user_id, await bcrypt.hash(baru, 10));
    await User.hapusToken(token);
    res.redirect('/login?reset=ok');
  } catch (err) {
    console.error(err);
    gagal('Terjadi kesalahan server');
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
};