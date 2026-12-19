import mongoose from 'mongoose'
const productSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:120},
  description:{type:String,required:true,maxlength:2000},
  price:{type:Number,required:true,min:0},
  category:{type:String,required:true,enum:['Living','Seating','Tables','Bedroom','Storage','Lighting','Decor']},
  image:{type:String,required:true},
  tag:{type:String,default:''},
  stock:{type:Number,default:0,min:0},
  isActive:{type:Boolean,default:true}
},{timestamps:true})
export default mongoose.model('Product',productSchema)