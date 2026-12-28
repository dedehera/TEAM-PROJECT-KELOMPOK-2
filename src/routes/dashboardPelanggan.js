const express = require('express');
const router = express.Router();
const Service = require('../models/service');

router.get('/', async (req, res) => {
  const layanan = await Service.semua();
  res.render('pelanggan/dashboard', { layanan });
});

module.exports = router;