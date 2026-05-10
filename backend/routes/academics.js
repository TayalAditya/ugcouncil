const express = require('express');
const router = express.Router();
const Timetable = require('../models/Timetable');

// Get all timetables
router.get('/', async (req, res) => {
  try {
    const timetables = await Timetable.find();
    res.json(timetables);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;