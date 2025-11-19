const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  roleKey: { type: String, required: true },
  title: { type: String, required: true },
  company: String,
  location: String,
  salary: String,
  description: String
});

module.exports = mongoose.model('Job', JobSchema);
