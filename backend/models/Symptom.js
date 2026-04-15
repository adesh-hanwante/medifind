const mongoose = require('mongoose');

const symptomSchema = new mongoose.Schema({
  symptoms: [String],
  recommendedDoctor: String,
  urgency: String,
  advice: String
});

module.exports = mongoose.model('Symptom', symptomSchema);