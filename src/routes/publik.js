const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/publik');

router.get('/', ctrl.beranda);
router.get('/tentang', ctrl.tentang);
router.get('/kontak', ctrl.kontak);
router.get('/layanan-kami', ctrl.layanan);

module.exports = router;