const express = require('express');
const router = express.Router();
const Clinic = require('../models/Clinic');

// Get all clinics
router.get('/', async (req, res) => {
  try {
    const { language, specialization } = req.query;
    let filter = {};
    if (language) filter.languages = { $in: [language] };
    if (specialization) filter.specialization = specialization;
    const clinics = await Clinic.find(filter);
    res.json(clinics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single clinic
router.get('/:id', async (req, res) => {
  try {
    const clinic = await Clinic.findById(req.params.id);
    res.json(clinic);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;