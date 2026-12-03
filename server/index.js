const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();
const clientOrigin = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .trim()
  .replace(/\/+$/, '');

app.use(
  cors({
    origin: [clientOrigin, 'http://localhost:5173'],
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'House Construction API running' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'House Construction API running' });
});

app.use('/api/enquiries', enquiryRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });