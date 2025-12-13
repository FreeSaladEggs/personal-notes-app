const express = require("express");
const Message = require("../models/message");
const nodemailer = require("nodemailer");

const router = express.Router();

// Send message + email notification
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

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
