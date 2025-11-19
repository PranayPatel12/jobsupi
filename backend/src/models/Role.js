const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  requiredSkills: { type: [String], default: [] },
  niceToHave: { type: [String], default: [] },
  minEducation: { type: String, default: 'none' },
  personality: { type: [String], default: [] },
  description: { type: String }
});

module.exports = mongoose.model('Role', RoleSchema);
