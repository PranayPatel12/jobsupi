const express = require('express');
const router = express.Router();
const { recommendRolesForUser, getRoadmap, getJobs } = require('../controllers/recommendController');

router.post('/roles', recommendRolesForUser);
router.get('/roadmap/:roleKey', getRoadmap);
router.get('/jobs/:roleKey', getJobs);

module.exports = router;
