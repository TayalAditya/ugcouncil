const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  category: { type: String, required: true },
  achievement: { type: String, required: true },
  year: { type: Number, required: true },
});

module.exports = mongoose.model('Achievement', achievementSchema);