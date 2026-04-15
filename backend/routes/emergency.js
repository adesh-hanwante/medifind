const express = require('express');
const router = express.Router();
const Emergency = require('../models/Emergency');

router.get('/', async (req, res) => {
  try {
    const hospitals = await Emergency.find();
    res.json(hospitals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;