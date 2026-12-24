const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const router = express.Router();
const ctrl = require('../controllers/pesanan');
const { harusLogin } = require('../middleware/auth');

const folderUpload = path.join(__dirname, '../public/uploads');
fs.mkdirSync(folderUpload, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: folderUpload,
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, Date.now() + '-' + Math.round(Math.random() * 1e6) + ext);
    }
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) return cb(null, true);
    cb(new Error('Format foto harus JPG, PNG, atau WEBP'));
  }
});

router.get('/baru', harusLogin, ctrl.formBaru);
router.post('/baru', harusLogin, upload.single('foto'), ctrl.simpanBaru);
router.get('/status', harusLogin, ctrl.status);
router.get('/riwayat', harusLogin, ctrl.riwayat);

module.exports = router;
