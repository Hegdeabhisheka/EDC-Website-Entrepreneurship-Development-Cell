const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Startup = require('../models/Startup');
const Contact = require('../models/Contact');
const MOU = require('../models/MOU');
const Team = require('../models/Team');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const [
      totalEvents, upcomingEvents, completedEvents,
      totalStartups, pendingStartups, approvedStartups,
      totalContacts, newContacts,
      totalMOUs, totalTeam
    ] = await Promise.all([
      Event.countDocuments(),
      Event.countDocuments({ status: 'upcoming' }),
      Event.countDocuments({ status: 'completed' }),
      Startup.countDocuments(),
      Startup.countDocuments({ status: 'pending' }),
      Startup.countDocuments({ status: 'approved' }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      MOU.countDocuments({ isActive: true }),
      Team.countDocuments({ isActive: true })
    ]);

    const recentStartups = await Startup.find().sort({ submittedAt: -1 }).limit(5).select('startupName founderName domain status submittedAt');
    const recentContacts = await Contact.find().sort({ createdAt: -1 }).limit(5).select('name email subject status createdAt');
    const upcomingEventsList = await Event.find({ status: 'upcoming' }).sort({ date: 1 }).limit(5).select('title date venue category');

    res.json({
      success: true,
      data: {
        events: { total: totalEvents, upcoming: upcomingEvents, completed: completedEvents },
        startups: { total: totalStartups, pending: pendingStartups, approved: approvedStartups },
        contacts: { total: totalContacts, new: newContacts },
        mous: totalMOUs,
        team: totalTeam,
        recent: { startups: recentStartups, contacts: recentContacts, upcomingEvents: upcomingEventsList }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Public stats for homepage
router.get('/public', async (req, res) => {
  try {
    const [events, startups, mous, team] = await Promise.all([
      Event.countDocuments(),
      Startup.countDocuments({ status: { $in: ['approved', 'incubated'] } }),
      MOU.countDocuments({ isActive: true }),
      Team.countDocuments({ isActive: true })
    ]);
    res.json({ success: true, data: { events, startups, mous, team } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
