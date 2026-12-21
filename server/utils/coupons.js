import Coupon from '../models/Coupon.js'

export const DEFAULT_COUPONS = {
  WELCOME10: 10,
  MODERN15: 15,
}

export async function findCoupon(code) {
  const normalizedCode = String(code || '').trim().toUpperCase()
  if (!normalizedCode) return { error: 'Please enter a promo code.' }

  const coupon = await Coupon.findOne({ code: normalizedCode, isActive: true })
  if (coupon) {
    if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) {
      return { error: 'This promo code has expired.' }
    }
    return { code: coupon.code, discountPercent: coupon.discountPercent }
  }

  const discountPercent = DEFAULT_COUPONS[normalizedCode]
  return discountPercent
    ? { code: normalizedCode, discountPercent }
    : { error: 'Invalid promo code.' }
}

export function calculateDiscount(subtotal, discountPercent) {
  return Math.round((Number(subtotal) * Number(discountPercent) / 100 + Number.EPSILON) * 100) / 100
}
