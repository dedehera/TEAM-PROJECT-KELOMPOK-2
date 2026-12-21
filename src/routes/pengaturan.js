const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/pengaturan');
const { harusLogin, harusAdmin } = require('../middleware/auth');

// Router ini dipakai di /pelanggan dan /admin
const cek = (req, res, next) =>
  req.baseUrl === '/admin' ? harusAdmin(req, res, next) : harusLogin(req, res, next);

router.get('/pengaturan', cek, ctrl.tampil);
router.post('/pengaturan/profil', cek, ctrl.simpanProfil);
router.post('/pengaturan/password', cek, ctrl.ubahPassword);

router.get('/dashboard', cek, (req, res) => {
  res.redirect(req.baseUrl + '/pengaturan');
});

module.exports = router;