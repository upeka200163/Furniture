import { Router } from "express";
import Coupon from "../models/Coupon.js";

const router = Router();

// Default built-in promo codes fallback
const DEFAULT_COUPONS = {
  WELCOME10: 10,
  MODERN15: 15,
};

// POST /api/coupons/validate
router.post("/validate", async (req, res) => {
  try {
    const code = String(req.body.code || "").trim().toUpperCase();
    if (!code) {
      return res.status(400).json({ message: "Please enter a promo code." });
    }

    const coupon = await Coupon.findOne({ code, isActive: true });
    if (coupon) {
      if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) {
        return res.status(400).json({ message: "This promo code has expired." });
      }
      return res.json({
        code: coupon.code,
        discountPercent: coupon.discountPercent,
        message: `${coupon.discountPercent}% discount applied!`,
      });
    }

    if (DEFAULT_COUPONS[code]) {
      return res.json({
        code,
        discountPercent: DEFAULT_COUPONS[code],
        message: `${DEFAULT_COUPONS[code]}% discount applied!`,
      });
    }

    return res.status(404).json({ message: "Invalid promo code." });
  } catch (err) {
    console.error("Coupon validation error:", err);
    res.status(500).json({ message: "Could not validate promo code." });
  }
});

export default router;