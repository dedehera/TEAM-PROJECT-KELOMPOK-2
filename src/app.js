
require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'rahasia',
  resave: false,
  saveUninitialized: false
}));

// Data user tersedia di semua halaman EJS
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Notifikasi sekali tampil
app.use((req, res, next) => {
  res.locals.pesan = req.session.pesan || null;
  delete req.session.pesan;
  next();
});

// Semua route didaftarkan di sini
app.use('/', require('./routes/publik'));
app.use('/', require('./routes/auth'));

app.use('/pelanggan', require('./routes/dashboardPelanggan'));
app.use('/pelanggan', require('./routes/pengaturan'));

app.use('/layanan', require('./routes/layanan'));
app.use('/pesanan', require('./routes/pesanan'));
app.use('/pembayaran', require('./routes/pembayaran'));

// Route admin
app.use('/admin/layanan', require('./routes/adminLayanan'));
app.use('/admin/pesanan', require('./routes/adminPesanan'));
app.use('/admin/pembayaran', require('./routes/adminPembayaran'));

app.use('/admin', require('./routes/pengaturan'));
app.use('/admin', require('./routes/admin'));

// Halaman 404
app.use((req, res) => {
  res.status(404).render('404');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});
