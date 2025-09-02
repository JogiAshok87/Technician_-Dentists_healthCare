// routes/auth.js
const router = require('express').Router();
const { login } = require('../controllers/authController');

// POST /auth/login
router.post('/login', login);

module.exports = router;
