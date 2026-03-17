const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  category: {
    type: String,
    enum: ['faculty', 'core-team', 'student-coordinator', 'advisor'],
    required: true
  },
  department: { type: String },
  email: { type: String },
  linkedin: { type: String },
  photo: { type: String, default: '' },
  bio: { type: String },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Team', teamSchema);
