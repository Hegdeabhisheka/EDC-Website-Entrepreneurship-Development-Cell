const express = require('express');
const router = express.Router();
const Startup = require('../models/Startup');
const { protect, adminOnly } = require('../middleware/auth');

// GET all startups (admin)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const { status, domain, limit = 10, page = 1 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (domain) filter.domain = domain;
    const skip = (page - 1) * limit;
    const startups = await Startup.find(filter).sort({ submittedAt: -1 }).skip(skip).limit(Number(limit));
    const total = await Startup.countDocuments(filter);
    res.json({ success: true, data: startups, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET single startup (admin)
router.get('/:id', protect, adminOnly, async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);
    if (!startup) return res.status(404).json({ success: false, message: 'Startup not found' });
    res.json({ success: true, data: startup });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST submit startup (public)
router.post('/', async (req, res) => {
  try {
    const startup = await Startup.create(req.body);
    res.status(201).json({ success: true, message: 'Startup submitted successfully! We will review and get back to you.', data: { id: startup._id } });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT update startup status (admin)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const startup = await Startup.findByIdAndUpdate(req.params.id, { status, adminNotes }, { new: true });
    if (!startup) return res.status(404).json({ success: false, message: 'Startup not found' });
    res.json({ success: true, data: startup });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE startup (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Startup.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Startup deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
