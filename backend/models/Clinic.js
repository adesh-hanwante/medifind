const mongoose = require('mongoose');

const clinicSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  fee: Number,
  languages: [String],
  rating: Number,
  distance: String,
  address: String,
  openNow: Boolean,
  timing: String,
  phone: String,
  lat: Number,
  lng: Number
});

module.exports = mongoose.model('Clinic', clinicSchema);