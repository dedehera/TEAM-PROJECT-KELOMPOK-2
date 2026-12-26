const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/pembayaran');
const { harusAdmin } = require('../middleware/auth');

router.get('/', harusAdmin, ctrl.adminDaftar);
router.post('/:id', harusAdmin, ctrl.adminVerifikasi);

module.exports = router;