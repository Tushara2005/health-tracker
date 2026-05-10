const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/authMiddleware');

// Get all entries for the logged-in user
router.get('/', auth, async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM health_entries WHERE user_id = ? ORDER BY date DESC',
    [req.user.id]
  );
  res.json(rows);
});

// Add a new entry
router.post('/', auth, async (req, res) => {
  const { calories, water, sleep, exercise, weight } = req.body;
  await pool.query(
    `INSERT INTO health_entries (user_id, calories, water, sleep, exercise, weight, date)
     VALUES (?, ?, ?, ?, ?, ?, NOW())`,
    [req.user.id, calories, water, sleep, exercise, weight]
  );
  res.json({ message: 'Entry added' });
});

module.exports = router;