const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// POST /api/enquiries
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, service, budget, message } = req.body;

    if (!name || !email || !phone || !service || !message) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields.' });
    }

    const enquiry = await Enquiry.create({ name, email, phone, service, budget, message });
    return res.status(201).json({ success: true, message: 'Enquiry submitted successfully!', data: enquiry });
  } catch (error) {
    console.error('Error saving enquiry:', error);
    return res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
});

// GET /api/enquiries (optional admin view)
router.get('/', async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: enquiries });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;