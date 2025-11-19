const { recommendRoles, getRoadmapForRole, findJobsForRole } = require('../services/recommender');
const UserProfile = require('../models/UserProfile');

exports.recommendRolesForUser = async (req, res) => {
  try {
    const user = req.body || {};
    // optionally save profile for records
    try { await UserProfile.create(user); } catch(e){}
    const roles = await recommendRoles(user, 5);
    res.json({ ok: true, roles });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
};

exports.getRoadmap = async (req, res) => {
  try {
    const { roleKey } = req.params;
    const roadmap = await getRoadmapForRole(roleKey);
    res.json({ ok: true, roadmap });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const { roleKey } = req.params;
    const { location, salary } = req.query;
    const jobs = await findJobsForRole(roleKey, { location, salaryExpectation: salary });
    res.json({ ok: true, jobs });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
};
