const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/layanan');
const { harusAdmin } = require('../middleware/auth');

router.get('/', harusAdmin, ctrl.adminDaftar);
router.get('/tambah', harusAdmin, ctrl.formTambah);
router.post('/tambah', harusAdmin, ctrl.simpanTambah);
router.get('/:id/edit', harusAdmin, ctrl.formEdit);
router.post('/:id/edit', harusAdmin, ctrl.simpanEdit);
router.post('/:id/hapus', harusAdmin, ctrl.hapus);

module.exports = router;