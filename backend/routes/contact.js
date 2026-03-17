const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { protect, adminOnly } = require('../middleware/auth');

// POST submit contact (public)
router.post('/', async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json({ success: true, message: 'Message sent successfully! We will get back to you soon.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// GET all contacts (admin)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const { status, limit = 10, page = 1 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const skip = (page - 1) * limit;
    const contacts = await Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    const total = await Contact.countDocuments(filter);
    res.json({ success: true, data: contacts, total });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT mark as read/replied (admin)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json({ success: true, data: contact });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
