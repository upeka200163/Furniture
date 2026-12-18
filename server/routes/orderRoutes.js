import {Router} from 'express'
import {createOrder,createPayHereCheckout,payhereNotify,myOrders,allOrders,updateOrderStatus,getOrderPaymentStatus} from '../controllers/orderController.js'
import {protect,adminOnly} from '../middleware/authMiddleware.js'
const router=Router()
router.post('/payhere/notify', (req,res,next)=>next()) // Public PayHere server-to-server callback
router.post('/payhere/notify', payhereNotify)
router.post('/',protect,createOrder)
router.post('/checkout/payhere',protect,createPayHereCheckout)
router.get('/payment/:id',protect,getOrderPaymentStatus)
router.get('/my',protect,myOrders)
router.get('/',protect,adminOnly,allOrders)
router.patch('/:id/status',protect,adminOnly,updateOrderStatus)
export default router
