const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// SQLite database
const db = new sqlite3.Database(path.join(__dirname, '../rupin.db'), err => {
  if (err) console.error('DB connection error', err);
});

// POST /users/search
router.post('/search', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });

  const sql = `SELECT id, name, email, phone FROM users WHERE name LIKE ? LIMIT 1000`;
  db.all(sql, [`%${name}%`], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(rows);
  });
});

// POST /users/add
router.post('/add', (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email required' });

  const sql = `INSERT INTO users (name, email, phone) VALUES (?, ?, ?)`;
  db.run(sql, [name, email, phone || null], function(err) {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json({ id: this.lastID, name, email, phone });
  });
});

module.exports = router;
