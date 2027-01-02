const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/layanan');
const { harusLogin } = require('../middleware/auth');

router.get('/', harusLogin, ctrl.pelanggan);

module.exports = router;