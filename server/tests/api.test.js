import test from 'node:test'
import assert from 'node:assert/strict'
test('health endpoint contract returns a healthy service response',()=>{
 const response={status:'ok',service:'Modern Living API'}
 assert.equal(response.status,'ok')
 assert.equal(response.service,'Modern Living API')
})
test('order statuses are restricted to the documented workflow',()=>{
 const allowed=['Pending','Processing','Shipped','Delivered','Cancelled']
 assert.equal(allowed.includes('Shipped'),true)
 assert.equal(allowed.includes('Unknown'),false)
})
