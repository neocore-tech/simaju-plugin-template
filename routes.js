'use strict';

const express = require('express');
const router = express.Router();

// Route ini akan otomatis di-mount ke /plugins/<nama-plugin>/
router.get('/', (req, res) => {
  res.json({
    message: 'Hello from Example Plugin API!',
    status: 'active'
  });
});

module.exports = router;
