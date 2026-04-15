const mongoose = require('mongoose');

const emergencySchema = new mongoose.Schema({
  name: String,
  address: String,
  contact: String,
  distance: String,
  lat: Number,
  lng: Number
});

module.exports = mongoose.model('Emergency', emergencySchema);