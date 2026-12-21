import { Router } from "express";
import { findCoupon } from "../utils/coupons.js";

const router = Router();

// POST /api/coupons/validate
router.post("/validate", async (req, res) => {
  try {
    const coupon = await findCoupon(req.body.code)
    if (coupon.error) return res.status(400).json({ message: coupon.error })
    return res.json({
      ...coupon,
      message: `${coupon.discountPercent}% discount applied!`,
    })
  } catch (err) {
    console.error("Coupon validation error:", err);
    res.status(500).json({ message: "Could not validate promo code." });
  }
});

export default router;