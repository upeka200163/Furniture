import express from "express";
import mongoose from "mongoose";
import Review from "../models/Review.js";

const router = express.Router();

// GET /api/reviews/:productId
router.get("/:productId", async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({
      createdAt: -1,
    });
    res.json({ reviews });
  } catch (err) {
    console.error("Get reviews error:", err);
    res.status(500).json({ message: "Failed to load reviews." });
  }
});

// POST /api/reviews
router.post("/", async (req, res) => {
  try {
    const { productId, name, rating, comment } = req.body;
    if (
      !productId ||
      !mongoose.isValidObjectId(productId) ||
      typeof name !== 'string' ||
      !name.trim() ||
      name.trim().length > 80 ||
      typeof comment !== 'string' ||
      !comment.trim() ||
      comment.trim().length > 2000 ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({ message: "Please fill all review fields." });
    }
    const review = await Review.create({
      productId: String(productId),
      name: name.trim(),
      rating: Number(rating),
      comment: comment.trim(),
    });
    res.status(201).json({ review });
  } catch (err) {
    console.error("Create review error:", err);
    res.status(500).json({ message: "Failed to submit review." });
  }
});

export default router;