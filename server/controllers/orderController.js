import crypto from 'node:crypto'
import Order from '../models/Order.js'
import Product from '../models/Product.js'

const money = n => Number(n).toFixed(2)
const md5 = s => crypto.createHash('md5').update(String(s)).digest('hex').toUpperCase()
const payhereHash = (merchantId, orderId, amount, currency, secret) =>
  md5(`${merchantId}${orderId}${money(amount)}${currency}${md5(secret)}`)

async function buildOrder(req, items, shippingAddress, paymentMethod) {
  if (!Array.isArray(items) || !items.length) throw Object.assign(new Error('Your cart is empty.'), {status:400})
  const required=['fullName','phone','address','city','postalCode']
  if (!shippingAddress || required.some(k=>!String(shippingAddress[k]||'').trim()))
    throw Object.assign(new Error('Complete all delivery details.'), {status:400})
  const orderItems=[]; let totalPrice=0
  for (const item of items) {
    const product=await Product.findOne({_id:item.product,isActive:true})
    const quantity=Number(item.quantity)
    if (!product || !Number.isInteger(quantity) || quantity<1) throw Object.assign(new Error('One or more products are invalid.'),{status:400})
    if (product.stock<quantity) throw Object.assign(new Error(`Insufficient stock for ${product.name}.`),{status:409})
    orderItems.push({product:product._id,name:product.name,image:product.image,price:product.price,quantity})
    totalPrice += product.price*quantity
  }
  // Atomic stock reservation; restore already reserved stock if a later reservation fails.
  const reserved=[]
  try {
    for (const item of orderItems) {
      const result=await Product.updateOne({_id:item.product,stock:{$gte:item.quantity}},{$inc:{stock:-item.quantity}})
      if (!result.modifiedCount) throw Object.assign(new Error(`Insufficient stock for ${item.name}.`),{status:409})
      reserved.push(item)
    }
    return await Order.create({user:req.user._id,items:orderItems,shippingAddress,totalPrice,currency:'LKR',paymentMethod})
  } catch (e) {
    for (const item of reserved) await Product.updateOne({_id:item.product},{$inc:{stock:item.quantity}})
    throw e
  }
}

export async function createOrder(req,res){
 try { const order=await buildOrder(req,req.body.items,req.body.shippingAddress,'Cash on delivery'); res.status(201).json({order}) }
 catch(e){res.status(e.status||500).json({message:e.message||'Could not place order.'})}
}

export async function createPayHereCheckout(req,res) {
  try {
    const {items,shippingAddress}=req.body
    const merchantId=process.env.PAYHERE_MERCHANT_ID
    const merchantSecret=process.env.PAYHERE_MERCHANT_SECRET
    const publicUrl=process.env.SERVER_PUBLIC_URL
    const clientUrl=process.env.CLIENT_URL?.split(',')[0]
    if (!merchantId || !merchantSecret || !publicUrl || !clientUrl)
      return res.status(503).json({message:'PayHere is not configured. Add the PayHere credentials and public server URL to server/.env.'})
    const order=await buildOrder(req,items,shippingAddress,'PayHere')
    const [firstName,...lastParts]=String(order.shippingAddress.fullName).trim().split(/\s+/)
    const amount=money(order.totalPrice)
    const payload={
      merchant_id:merchantId,return_url:`${clientUrl}/payment/result?orderId=${order._id}`,
      cancel_url:`${clientUrl}/payment/result?orderId=${order._id}&cancelled=1`,
      notify_url:`${publicUrl.replace(/\/$/,'')}/api/orders/payhere/notify`,
      first_name:firstName,last_name:lastParts.join(' ')||firstName,
      email:req.user.email,phone:order.shippingAddress.phone,
      address:order.shippingAddress.address,city:order.shippingAddress.city,country:'Sri Lanka',
      order_id:String(order._id),items:order.items.map(i=>`${i.name} x ${i.quantity}`).join(', ').slice(0,250),
      currency:'LKR',amount,hash:payhereHash(merchantId,String(order._id),amount,'LKR',merchantSecret)
    }
    res.status(201).json({paymentUrl:process.env.PAYHERE_SANDBOX==='false'?'https://www.payhere.lk/pay/checkout':'https://sandbox.payhere.lk/pay/checkout',payload,orderId:order._id})
  } catch(e) { res.status(e.status||500).json({message:e.message||'Could not create checkout.'}) }
}

export async function payhereNotify(req,res) {
  try {
    const b=req.body||{}
    const {merchant_id,order_id,payhere_amount,payhere_currency,status_code,md5sig}=b
    if (!merchant_id||!order_id||!payhere_amount||!payhere_currency||!status_code||!md5sig)
      return res.status(400).send('Missing payment notification fields')
    if (merchant_id!==process.env.PAYHERE_MERCHANT_ID) return res.status(400).send('Invalid merchant')
    const expected=md5(`${merchant_id}${order_id}${payhere_amount}${payhere_currency}${status_code}${md5(process.env.PAYHERE_MERCHANT_SECRET||'')}`)
    const a=Buffer.from(expected.toUpperCase()), c=Buffer.from(String(md5sig).toUpperCase())
    if (a.length!==c.length || !crypto.timingSafeEqual(a,c)) return res.status(400).send('Invalid signature')
    const order=await Order.findById(order_id)
    if (!order) return res.status(404).send('Order not found')
    if (order.paymentStatus!=='Pending') return res.status(200).send('Already processed')
    if (payhere_currency!=='LKR' || Number(payhere_amount).toFixed(2)!==Number(order.totalPrice).toFixed(2))
      return res.status(400).send('Payment amount mismatch')
    if (String(status_code)==='2') {
      order.paymentStatus='Paid'; order.paymentId=String(b.payment_id||''); order.status='Processing'
    } else if (['-1','-2','-3'].includes(String(status_code))) {
      order.paymentStatus='Failed'
      // Restore stock only once for failed/cancelled payment.
      for (const item of order.items) await Product.updateOne({_id:item.product},{$inc:{stock:item.quantity}})
    }
    await order.save()
    res.status(200).send('OK')
  } catch(e) { console.error('PayHere notification error:',e); res.status(500).send('Notification processing failed') }
}

export async function getOrderPaymentStatus(req,res) {
  const order=await Order.findOne({_id:req.params.id,user:req.user._id}).select('paymentStatus status totalPrice currency')
  if(!order)return res.status(404).json({message:'Order not found.'})
  res.json({order})
}

export async function myOrders(req,res){const orders=await Order.find({user:req.user._id}).sort({createdAt:-1});res.json({orders})}
export async function allOrders(req,res){const orders=await Order.find().populate('user','name email').sort({createdAt:-1});res.json({orders})}
export async function updateOrderStatus(req,res){
 const allowed=['Pending','Processing','Shipped','Delivered','Cancelled']
 if(!allowed.includes(req.body.status))return res.status(400).json({message:'Invalid order status.'})
 const order=await Order.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true})
 if(!order)return res.status(404).json({message:'Order not found.'})
 res.json({order})
}
