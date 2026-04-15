const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/clinics', require('./routes/clinics'));
app.use('/api/symptoms', require('./routes/symptoms'));
app.use('/api/emergency', require('./routes/emergency'));
app.use('/api/translate', require('./routes/translate'));

// Test route
app.get('/', (req, res) => {
  res.send('MediFind API is running');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.log('MongoDB error:', err));