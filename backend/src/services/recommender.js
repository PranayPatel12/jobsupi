// Simple rule-based recommender
const Role = require('../models/Role');
const Roadmap = require('../models/Roadmap');
const Job = require('../models/Job');

function scoreRoleForUser(role, user) {
  let score = 0;
  // match required skills
  if (role.requiredSkills && role.requiredSkills.length) {
    const matched = role.requiredSkills.filter(s => (user.skills || []).includes(s)).length;
    score += matched * 20;
  }
  // nice to have
  if (role.niceToHave && role.niceToHave.length) {
    const matched = role.niceToHave.filter(s => (user.skills || []).includes(s)).length;
    score += matched * 5;
  }
  // education
  if (role.minEducation && user.education) {
    try {
      if (role.minEducation.toLowerCase() === user.education.toLowerCase()) score += 10;
    } catch(e){}
    // treat 'none' as match
    if (role.minEducation === 'none') score += 5;
  }
  // personality overlap
  if (role.personality && role.personality.length && user.personality) {
    const matched = role.personality.filter(p => user.personality.includes(p)).length;
    score += matched * 7;
  }
  return score;
}

async function recommendRoles(user, limit = 5) {
  const roles = await Role.find();
  const scored = roles.map(role => ({ role, score: scoreRoleForUser(role, user) }));
  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, limit).map(item => ({
    key: item.role.key,
    title: item.role.title,
    score: item.score,
    requiredSkills: item.role.requiredSkills,
    niceToHave: item.role.niceToHave,
    description: item.role.description
  }));
  return top;
}

async function getRoadmapForRole(roleKey) {
  return await Roadmap.findOne({ roleKey });
}

async function findJobsForRole(roleKey, { location, salaryExpectation }) {
  const query = { roleKey };
  if (location) query.location = new RegExp(location, 'i');
  if (salaryExpectation) {
    // crude parse: take number part before '-' if exists
    const parts = salaryExpectation.split('-')[0].replace(/[^0-9]/g,'');
    if (parts) query.salary = new RegExp(parts, 'i');
  }
  return await Job.find(query).limit(20);
}

module.exports = { recommendRoles, getRoadmapForRole, findJobsForRole };
