const mongoose = require('mongoose');

const mouSchema = new mongoose.Schema({
  organizationName: { type: String, required: true },
  type: {
    type: String,
    enum: ['industry', 'academia', 'government', 'ngo', 'startup', 'international'],
    required: true
  },
  logo: { type: String, default: '' },
  description: { type: String },
  signedDate: { type: Date },
  validTill: { type: Date },
  benefitsToStudents: [String],
  contactPerson: { name: String, email: String, designation: String },
  website: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MOU', mouSchema);
