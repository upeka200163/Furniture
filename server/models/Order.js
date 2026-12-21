import mongoose from 'mongoose'
const orderSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  items:[{product:{type:mongoose.Schema.Types.ObjectId,ref:'Product',required:true},name:String,image:String,price:Number,quantity:{type:Number,required:true,min:1}}],
  shippingAddress:{fullName:{type:String,required:true},phone:{type:String,required:true},address:{type:String,required:true},city:{type:String,required:true},postalCode:{type:String,required:true}},
  subtotal:{type:Number,min:0},
  discountAmount:{type:Number,min:0,default:0},
  couponCode:{type:String,trim:true},
  discountPercent:{type:Number,min:0,max:90},
  totalPrice:{type:Number,required:true,min:0},
  currency:{type:String,enum:['LKR'],default:'LKR'},
  status:{type:String,enum:['Pending','Processing','Shipped','Delivered','Cancelled'],default:'Pending'},
  paymentMethod:{type:String,enum:['PayHere','Cash on delivery'],default:'PayHere'},
  paymentStatus:{type:String,enum:['Pending','Paid','Failed'],default:'Pending'},
  paymentId:{type:String,default:''}
},{timestamps:true})
export default mongoose.model('Order', orderSchema)
