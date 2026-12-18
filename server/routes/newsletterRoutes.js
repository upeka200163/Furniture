import express from "express";
import Newsletter from "../models/Newsletter.js";

const router = express.Router();

// POST /api/newsletter
router.post("/", async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(200).json({
        message: "You're already subscribed to Modern Living!",
        alreadySubscribed: true,
      });
    }

    await Newsletter.create({ email });
    return res.status(201).json({
      message: "Thank you for subscribing to Modern Living!",
      alreadySubscribed: false,
    });
  } catch (err) {
    console.error("Newsletter error:", err);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
});

export default router;