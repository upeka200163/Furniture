import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { calculateDiscount } from '../utils/coupons.js'
import Order from '../models/Order.js'
import { getOrderStatusTransition } from '../utils/orderStatus.js'

process.env.NODE_ENV = 'test'
const { default: app } = await import('../server.js')
let server
let baseUrl

before(async () => {
 server = app.listen(0, '127.0.0.1')
 await new Promise((resolve) => server.once('listening', resolve))
 baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
 await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
})

test('health endpoint returns a healthy service response', async () => {
 const response = await fetch(`${baseUrl}/api/health`)
 assert.equal(response.status, 200)
 assert.deepEqual(await response.json(), { status: 'ok', service: 'Modern Living API' })
})

test('order schema restricts statuses to the documented workflow', () => {
 const allowed = Order.schema.path('status').enumValues
 assert.deepEqual(allowed, ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'])
 assert.equal(allowed.includes('Unknown'), false)
})

test('order transitions reject unpaid PayHere processing and cancellation', () => {
 const unpaidOrder = { status: 'Pending', paymentMethod: 'PayHere', paymentStatus: 'Pending' }
 assert.equal(getOrderStatusTransition(unpaidOrder, 'Processing').status, 409)
 assert.equal(getOrderStatusTransition(unpaidOrder, 'Cancelled').status, 409)
})

test('cancelling a COD order restores reserved stock once, while failed PayHere stock is already restored', () => {
 const cod = { status: 'Processing', paymentMethod: 'Cash on delivery', paymentStatus: 'Pending' }
 const failedPayHere = { status: 'Pending', paymentMethod: 'PayHere', paymentStatus: 'Failed' }
 assert.equal(getOrderStatusTransition(cod, 'Cancelled').restock, true)
 assert.equal(getOrderStatusTransition(failedPayHere, 'Cancelled').restock, false)
})

test('order status transitions do not allow moving completed orders backwards', () => {
 const delivered = { status: 'Delivered', paymentMethod: 'Cash on delivery', paymentStatus: 'Pending' }
 assert.equal(getOrderStatusTransition(delivered, 'Processing').status, 409)
})

test('coupon discounts are calculated to currency precision',()=>{
 assert.equal(calculateDiscount(1899,10),189.9)
 assert.equal(calculateDiscount(10.01,15),1.5)
})

test('invalid registration input is rejected before database access', async () => {
 const response = await fetch(`${baseUrl}/api/auth/register`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'A', email: 'not-an-email', password: 'short' }),
 })
 assert.equal(response.status, 400)
})

test('empty coupon codes return a client error without database access', async () => {
 const response = await fetch(`${baseUrl}/api/coupons/validate`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ code: '' }),
 })
 assert.equal(response.status, 400)
})

test('invalid reviews are rejected before database access', async () => {
 const response = await fetch(`${baseUrl}/api/reviews`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ productId: 'product', name: 'A', rating: 8, comment: 'Invalid rating' }),
 })
 assert.equal(response.status, 400)
})

test('newsletter rejects non-string email before database access', async () => {
 const response = await fetch(`${baseUrl}/api/newsletter`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 123 }),
 })
 assert.equal(response.status, 400)
})

test('inquiries reject malformed contact fields before database access', async () => {
 const response = await fetch(`${baseUrl}/api/inquiries`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: {}, email: 'not-an-email', topic: 'Support', message: 'A valid message' }),
 })
 assert.equal(response.status, 400)
})

test('protected order routes require authentication', async () => {
 const response = await fetch(`${baseUrl}/api/orders/my`)
 assert.equal(response.status, 401)
})
