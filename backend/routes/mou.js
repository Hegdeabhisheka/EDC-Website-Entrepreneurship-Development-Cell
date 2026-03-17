const express = require('express');
const router = express.Router();
const MOU = require('../models/MOU');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const filter = { isActive: true };
    if (type) filter.type = type;
    const mous = await MOU.find(filter).sort({ signedDate: -1 });
    res.json({ success: true, data: mous });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const mou = await MOU.create(req.body);
    res.status(201).json({ success: true, data: mou });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const mou = await MOU.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: mou });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await MOU.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'MOU deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
