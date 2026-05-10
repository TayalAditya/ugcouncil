const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true },
  branch: { type: String, required: true },
  semester: { type: Number, required: true },
});

module.exports = mongoose.model('Course', courseSchema);