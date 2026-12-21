import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { calculateDiscount } from '../utils/coupons.js'
import Order from '../models/Order.js'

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

test('protected order routes require authentication', async () => {
 const response = await fetch(`${baseUrl}/api/orders/my`)
 assert.equal(response.status, 401)
})
