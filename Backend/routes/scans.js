// routes/scans.js
const router = require('express').Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB limit
const { verifyToken, requireRole } = require('../middleware/auth');
const { uploadScan, getAllScans } = require('../controllers/scanController');

// POST /scans/upload  (Technician only)
router.post('/upload', verifyToken, requireRole('Technician'), upload.single('image'), uploadScan);

// GET /scans/  (Dentist only)
router.get('/', verifyToken, requireRole('Dentist'), getAllScans);

module.exports = router;
