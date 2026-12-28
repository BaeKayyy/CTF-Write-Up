const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  if (req.session.username !== 'admin') {
    return res.status(403).json({ message: 'Only the Hokage may open this archive.' });
  }
  res.json({ flag: process.env.DYNAMIC_FLAG || process.env.FLAG || 'HF10{set_the_FLAG_environment_variable}' });
});

module.exports = router;
