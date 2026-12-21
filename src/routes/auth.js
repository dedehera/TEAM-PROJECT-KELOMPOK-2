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
router.get('/lupa-password', ctrl.formLupa);
router.post('/lupa-password', ctrl.prosesLupa);
router.get('/reset/:token', ctrl.formReset);
router.post('/reset/:token', ctrl.prosesReset);

module.exports = router;