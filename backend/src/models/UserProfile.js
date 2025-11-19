const mongoose = require('mongoose');

const UserProfileSchema = new mongoose.Schema({
  name: String,
  skills: { type: [String], default: [] },
  interests: { type: [String], default: [] },
  experience: String,
  education: String,
  personality: { type: [String], default: [] },
  location: String,
  salaryExpectation: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UserProfile', UserProfileSchema);
