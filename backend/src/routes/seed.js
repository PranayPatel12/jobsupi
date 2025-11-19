const express = require('express');
const router = express.Router();

// For safety, we won't expose a route that wipes DB by default.
router.get('/', (req, res) => res.json({ ok: true, msg: 'Use the seed script manually: npm run seed' }));

module.exports = router;
