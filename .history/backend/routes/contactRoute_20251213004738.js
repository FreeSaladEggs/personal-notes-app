const express = require("express");
const Message = require("../models/message");
const nodemailer = require("nodemailer");

const router = express.Router();

// Send message + email notification
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  const newMessage = new Message({ name, email, message });
  await newMessage.save();

  // Email Setup
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: email,
    to: process.env.MAIL_TO,
    subject: "New Contact Form Message",
    text: `From: ${name}\nEmail: ${email}\nMessage: ${message}`,
  });

  res.json({ success: true });
});

module.exports = router;
