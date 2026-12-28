const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/admin');
const { harusAdmin } = require('../middleware/auth');

router.get('/dashboard', harusAdmin, ctrl.dashboard);
router.get('/pelanggan', harusAdmin, ctrl.pelanggan);
router.get('/teknisi', harusAdmin, ctrl.teknisi);

module.exports = router;