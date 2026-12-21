import express from "express";
import Newsletter from "../models/Newsletter.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: POST /api/newsletter
router.post("/", async (req, res) => {
  try {
    const rawEmail = req.body?.email;
    const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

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

// Admin: GET /api/newsletter
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    res.json({ subscribers });
  } catch (err) {
    res.status(500).json({ message: "Failed to load subscribers." });
  }
});

// Admin: DELETE /api/newsletter/:id
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Newsletter.findByIdAndDelete(req.params.id);
    res.json({ message: "Subscriber removed." });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove subscriber." });
  }
});

export default router;