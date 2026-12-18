import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({
  name: {type:String, required:true, trim:true, minlength:2, maxlength:80},
  email: {type:String, required:true, unique:true, lowercase:true, trim:true},
  password: {type:String, required:true, minlength:8, select:false},
  role: {type:String, enum:['customer','admin'], default:'customer'},
  passwordResetToken:{type:String,select:false},
  passwordResetExpires:{type:Date,select:false}
}, {timestamps:true})
export default mongoose.model('User', userSchema)
