const mongoose = require('mongoose');

const startupSchema = new mongoose.Schema({
  startupName: { type: String, required: true },
  founderName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  college: { type: String },
  domain: {
    type: String,
    enum: ['tech', 'social', 'health', 'education', 'fintech', 'agritech', 'ecommerce', 'other'],
    required: true
  },
  stage: {
    type: String,
    enum: ['idea', 'prototype', 'mvp', 'growth', 'scaling'],
    required: true
  },
  description: { type: String, required: true },
  problem: { type: String },
  solution: { type: String },
  targetMarket: { type: String },
  businessModel: { type: String },
  teamSize: { type: Number, default: 1 },
  pitchDeck: { type: String },
  website: { type: String },
  linkedIn: { type: String },
  fundingRequired: { type: Boolean, default: false },
  fundingAmount: { type: Number },
  status: {
    type: String,
    enum: ['pending', 'under-review', 'approved', 'rejected', 'incubated'],
    default: 'pending'
  },
  adminNotes: { type: String },
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Startup', startupSchema);
