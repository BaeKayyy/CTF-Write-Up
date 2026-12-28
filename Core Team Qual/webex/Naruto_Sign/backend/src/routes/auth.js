const express = require('express');
const { getDB } = require('../config/db');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.post('/login', asyncHandler(async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password are required.' });
  }

  const user = await getDB().collection('users').findOne({ username, password });

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }

  req.session.username = user.username;
  return res.json({ success: true, username: user.username });
}));

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ success: true });
  });
});

router.get('/session', (req, res) => {
  res.json({ username: req.session.username || null });
});

module.exports = router;
