const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/pembayaran');
const { harusLogin } = require('../middleware/auth');

router.get('/', harusLogin, ctrl.form);
router.post('/', harusLogin, ctrl.konfirmasi);

module.exports = router;