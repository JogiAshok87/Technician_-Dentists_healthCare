// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const authRoutes = require('./routes/auth');
const scanRoutes = require('./routes/scans');
const db = require('./db'); // ensures DB file exists / init

app.use(cors());
app.use(express.json());

// mount routes
app.use('/auth', authRoutes);
app.use('/scans', scanRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`OralVis backend running on http://localhost:${PORT}`);
});
