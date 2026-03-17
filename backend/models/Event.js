const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String },
  venue: { type: String },
  category: {
    type: String,
    enum: ['workshop', 'seminar', 'competition', 'networking', 'csr', 'women-empowerment', 'outreach', 'other'],
    default: 'other'
  },
  image: { type: String, default: '' },
  registrationLink: { type: String },
  speakers: [{ name: String, designation: String, company: String }],
  maxParticipants: { type: Number },
  currentParticipants: { type: Number, default: 0 },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed'], default: 'upcoming' },
  highlights: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
