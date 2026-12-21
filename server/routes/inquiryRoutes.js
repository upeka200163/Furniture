import { Router } from "express";
import Inquiry from "../models/Inquiry.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = Router();

// Public: POST /api/inquiries (from Home page ContactForm)
router.post("/", async (req, res) => {
  try {
    const { name, email, topic, message } = req.body || {};
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof topic !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !/^\S+@\S+\.\S+$/.test(email.trim()) ||
      !topic.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({ message: "Please fill in all fields." });
    }
    const inquiry = await Inquiry.create({
      name: name.trim(),
      email: email.trim(),
      topic: topic.trim(),
      message: message.trim(),
    });
    res.status(201).json({ inquiry, message: "Thank you! Your message has been sent." });
  } catch (err) {
    console.error("Create inquiry error:", err);
    res.status(500).json({ message: "Could not send enquiry." });
  }
});

// Admin: GET /api/inquiries
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json({ inquiries });
  } catch (err) {
    res.status(500).json({ message: "Failed to load inquiries." });
  }
});

// Admin: PATCH /api/inquiries/:id/read
router.patch("/:id/read", protect, adminOnly, async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!inquiry) return res.status(404).json({ message: "Inquiry not found." });
    res.json({ inquiry });
  } catch (err) {
    res.status(500).json({ message: "Failed to update inquiry." });
  }
});

// Admin: DELETE /api/inquiries/:id
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ message: "Inquiry deleted." });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete inquiry." });
  }
});

export default router;