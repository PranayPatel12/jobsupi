const mongoose = require('mongoose');

const RoadmapSchema = new mongoose.Schema({
  roleKey: { type: String, required: true, unique: true },
  steps: { type: [String], default: [] }
});

module.exports = mongoose.model('Roadmap', RoadmapSchema);
