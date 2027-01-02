const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/layanan');
const { harusLogin } = require('../middleware/auth');

router.get('/dashboard', harusLogin, ctrl.dashboard);

module.exports = router;