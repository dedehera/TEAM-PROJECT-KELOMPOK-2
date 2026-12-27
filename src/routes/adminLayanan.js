const express = require('express');
const router = express.Router();
const layananCtrl = require('../controllers/layanan');

// Halaman daftar layanan (admin)
router.get('/', layananCtrl.adminDaftar);

// Halaman form tambah
router.get('/tambah', layananCtrl.formTambah);
router.post('/tambah', layananCtrl.simpanTambah);

// Halaman form edit
router.get('/:id/edit', layananCtrl.formEdit);
router.post('/:id/edit', layananCtrl.simpanEdit);

// Hapus layanan
router.post('/:id/hapus', layananCtrl.hapus);

module.exports = router;