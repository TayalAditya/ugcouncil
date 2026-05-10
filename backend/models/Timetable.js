const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  branch: { type: String, required: true },
  semester: { type: Number, required: true },
  courses: [{ type: String, required: true }],
});

module.exports = mongoose.model('Timetable', timetableSchema);