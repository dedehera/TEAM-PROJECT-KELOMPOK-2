const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/pesanan');
const { harusAdmin } = require('../middleware/auth');

router.get('/', harusAdmin, ctrl.adminDaftar);
router.get('/:id', harusAdmin, ctrl.adminDetail);
router.post('/:id', harusAdmin, ctrl.adminUbah);

module.exports = router;
