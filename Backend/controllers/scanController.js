// controllers/scanController.js
const db = require('../db');
const { uploadBufferToCloudinary } = require('../utils/cloudinary');

async function uploadScan(req, res) {
  try {
    // multer provides file in req.file
    if (!req.file) return res.status(400).json({ error: 'Image file is required' });

    const { patientName, patientId, scanType, region } = req.body;
    if (!patientName || !patientId || !scanType || !region) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // upload to Cloudinary
    const uploadResult = await uploadBufferToCloudinary(req.file.buffer, { folder: 'oralvis_scans' });
    const imageUrl = uploadResult.secure_url;
    const uploadDate = new Date().toISOString();
    const uploadedBy = req.user.id;

    const stmt = `INSERT INTO scans (patientName, patientId, scanType, region, imageUrl, uploadDate, uploadedBy)
                  VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.run(stmt, [patientName, patientId, scanType, region, imageUrl, uploadDate, uploadedBy], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      // this.lastID is the inserted scan id
      return res.json({
        success: true,
        scan: {
          id: this.lastID,
          patientName, patientId, scanType, region, imageUrl, uploadDate, uploadedBy
        }
      });
    });
  } catch (err) {
    console.error('Upload error', err);
    return res.status(500).json({ error: 'Upload failed', details: err.message });
  }
}

function getAllScans(req, res) {
  const q = `SELECT s.*, u.email AS uploadedByEmail
             FROM scans s
             LEFT JOIN users u ON s.uploadedBy = u.id
             ORDER BY uploadDate DESC`;
  db.all(q, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}

module.exports = { uploadScan, getAllScans };
