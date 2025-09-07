const express = require('express');
const router = express.Router();

// POST /math/sum
router.post('/sum', (req, res) => {
  const { x, y } = req.body;
  if (typeof x !== 'number' || typeof y !== 'number') {
    return res.status(400).json({ error: 'x and y must be numbers' });
  }
  res.json({ result: x + y });
});

module.exports = router;
