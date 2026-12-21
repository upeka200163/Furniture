import { Router } from 'express'
import PDFDocument from 'pdfkit'
import Order from '../models/Order.js'
import {
  createOrder,
  createPayHereCheckout,
  payhereNotify,
  myOrders,
  allOrders,
  updateOrderStatus,
  getOrderPaymentStatus,
} from '../controllers/orderController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'
import asyncHandler from '../utils/asyncHandler.js'

const router = Router()

router.post('/payhere/notify', payhereNotify) // Public PayHere server-to-server callback
router.post('/', protect, createOrder)
router.post('/checkout/payhere', protect, createPayHereCheckout)
router.get('/payment/:id', protect, asyncHandler(getOrderPaymentStatus))
router.get('/my', protect, asyncHandler(myOrders))

// GET /api/orders/:id/invoice — Download PDF Invoice
router.get('/:id/invoice', protect, asyncHandler(async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product')
    if (!order) return res.status(404).json({ message: 'Order not found.' })

    const isOwner = String(order.user) === String(req.user._id || req.user.id)
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized.' })
    }

    const orderRef = String(order._id).slice(-7).toUpperCase()
    const doc = new PDFDocument({ margin: 50 })

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', `attachment; filename="ModernLiving-Invoice-${orderRef}.pdf"`)
    doc.pipe(res)

    // Header
    doc.fontSize(22).fillColor('#303229').text('MODERN LIVING')
    doc.fontSize(9).fillColor('#9a7651').text('FURNITURE & OBJECTS', { characterSpacing: 2 })
    doc.moveDown(1.5)

    doc.fontSize(16).fillColor('#24231f').text(`Invoice #${orderRef}`)
    doc.fontSize(10).fillColor('#666')
      .text(`Date: ${new Date(order.createdAt).toLocaleDateString('en-LK')}`)
      .text(`Status: ${order.status}`)
      .text(`Payment Status: ${order.paymentStatus || order.paymentMethod || 'Pending'}`)
    doc.moveDown()

    // Shipping Address
    if (order.shippingAddress) {
      doc.fontSize(11).fillColor('#24231f').text('Shipping Details:', { underline: true })
      doc.fontSize(10).fillColor('#555')
        .text(order.shippingAddress.fullName || '')
        .text(order.shippingAddress.address || '')
        .text(`${order.shippingAddress.city || ''} ${order.shippingAddress.postalCode || ''}`)
        .text(`Phone: ${order.shippingAddress.phone || ''}`)
      doc.moveDown()
    }

    // Items
    doc.fontSize(11).fillColor('#24231f').text('Order Items:', { underline: true })
    doc.moveDown(0.5)
    ;(order.items || []).forEach((item) => {
      const name = item.product?.name || item.name || 'Furniture item'
      const qty = item.quantity || 1
      const price = Number(item.price || item.product?.price || 0)
      doc.fontSize(10).fillColor('#333')
        .text(`${name}  ×  ${qty}  —  LKR ${(price * qty).toLocaleString('en-LK', { minimumFractionDigits: 2 })}`)
    })

    doc.moveDown(1.5)
      if (Number(order.discountAmount) > 0) {
        doc.fontSize(10).fillColor('#555')
          .text(`Subtotal: LKR ${Number(order.subtotal || 0).toLocaleString('en-LK', { minimumFractionDigits: 2 })}`, { align: 'right' })
          .text(`Discount${order.couponCode ? ` (${order.couponCode})` : ''}: - LKR ${Number(order.discountAmount).toLocaleString('en-LK', { minimumFractionDigits: 2 })}`, { align: 'right' })
        doc.moveDown(0.5)
      }
    doc.fontSize(13).fillColor('#24231f')
      .text(`Total: LKR ${Number(order.totalPrice || 0).toLocaleString('en-LK', { minimumFractionDigits: 2 })}`, { align: 'right' })

    doc.moveDown(2)
    doc.fontSize(9).fillColor('#888').text('Thank you for shopping with Modern Living.', { align: 'center' })
    doc.end()
  } catch (err) {
    console.error('Invoice PDF error:', err)
    res.status(500).json({ message: 'Failed to generate invoice.' })
  }
}))

router.get('/', protect, adminOnly, asyncHandler(allOrders))
router.patch('/:id/status', protect, adminOnly, asyncHandler(updateOrderStatus))

export default router