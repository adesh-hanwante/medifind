const express = require('express');
const router = express.Router();
const Symptom = require('../models/Symptom');
const Clinic = require('../models/Clinic');

router.post('/check', async (req, res) => {
  try {
    const { symptoms } = req.body;
    const lowerSymptoms = symptoms.map(s => s.toLowerCase());

    const all = await Symptom.find();
    let bestMatch = null;
    let bestScore = 0;

    all.forEach(rule => {
      const matches = rule.symptoms.filter(s =>
        lowerSymptoms.includes(s.toLowerCase())
      ).length;
      if (matches > bestScore) {
        bestScore = matches;
        bestMatch = rule;
      }
    });

    // Fix: extract plain values from Mongoose document
    const recommendedDoctor = bestMatch ? bestMatch.recommendedDoctor : 'General Physician';
    const urgency = bestMatch ? bestMatch.urgency : 'Low';
    const advice = bestMatch ? bestMatch.advice : 'Please consult a general physician for proper diagnosis.';

    // Fetch matching clinics
    const clinics = await Clinic.find({
      specialization: { $regex: recommendedDoctor.split('/')[0].trim(), $options: 'i' }
    }).limit(5);

    const fallbackClinics = clinics.length > 0 ? clinics : await Clinic.find().limit(5);

    // Send plain object — no spread issues
    res.json({
      recommendedDoctor,
      urgency,
      advice,
      clinics: fallbackClinics
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;