const express = require('express');
const router = express.Router();
const Achievement = require('../models/Achievement');

// Get all achievements
router.get('/', async (req, res) => {
  try {
    const achievements = await Achievement.find();
    res.json(achievements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;