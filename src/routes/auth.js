const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/auth');

router.get('/login', ctrl.formLogin);
router.post('/login', ctrl.prosesLogin);
router.get('/daftar', ctrl.formDaftar);
router.post('/daftar', ctrl.prosesDaftar);
router.get('/admin/login', ctrl.formLoginAdmin);
router.post('/admin/login', ctrl.prosesLoginAdmin);
router.get('/logout', ctrl.logout);

module.exports = router;