const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const router = express.Router();

// Hardcoded admin credentials
const admin = {
  username: "admin",
  // Hash password: bcrypt.hashSync("password123", 10)
  password: "$2a$10$F7BExaH3N6Wl5HpHg9m5U.gAqJoI2vZ7f/Wu5YvfKJtxHzpaULa5y"
};

// Admin login route
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== admin.username || !bcrypt.compareSync(password, admin.password)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // Create JWT token
  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token });
});

module.exports = router;