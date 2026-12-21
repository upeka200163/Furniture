import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'
import nodemailer from 'nodemailer'
import User from '../models/User.js'
function makeToken(user){return jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'7d'})}
function publicUser(user){return {_id:user._id,name:user.name,email:user.email,role:user.role}}
function errorStatus(error){
 if(error.name==='ValidationError'||error.name==='CastError')return 400
 if(error.code===11000)return 409
 return 500
}
function mailer(){
 if(!process.env.SMTP_HOST||!process.env.SMTP_USER||!process.env.SMTP_PASS) return null
 return nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:process.env.SMTP_SECURE==='true',auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}})
}
export async function register(req,res){
 try{
  const body=req.body||{}
  const name=String(body.name||'').trim()
  const normalized=String(body.email||'').toLowerCase().trim()
  const password=body.password
  if(!name||!normalized||!password)return res.status(400).json({message:'Name, email and password are required.'})
  if(name.length<2||name.length>80)return res.status(400).json({message:'Name must contain between 2 and 80 characters.'})
  if(!/^\S+@\S+\.\S+$/.test(normalized))return res.status(400).json({message:'Enter a valid email address.'})
  if(String(password).length<8)return res.status(400).json({message:'Password must contain at least 8 characters.'})
  if(await User.findOne({email:normalized}))return res.status(409).json({message:'An account with this email already exists.'})
  const user=await User.create({name,email:normalized,password:await bcrypt.hash(String(password),12)})
  return res.status(201).json({token:makeToken(user),user:publicUser(user)})
 }catch(error){
  const status=errorStatus(error)
  return res.status(status).json({message:status===409?'An account with this email already exists.':status===400?error.message:'Could not create account.'})
 }
}
export async function login(req,res){
 try{
  const {email,password}=req.body||{}
  if(!email||!password)return res.status(400).json({message:'Email and password are required.'})
  const user=await User.findOne({email:String(email).toLowerCase().trim()}).select('+password')
  if(!user||!(await bcrypt.compare(password,user.password)))return res.status(401).json({message:'Email or password is incorrect.'})
  return res.json({token:makeToken(user),user:publicUser(user)})
 }catch{return res.status(500).json({message:'Could not sign in.'})}
}
export async function me(req,res){return res.json({user:publicUser(req.user)})}
export async function requestPasswordReset(req,res){
 try{
  const email=String(req.body?.email||'').toLowerCase().trim()
  const user=await User.findOne({email})
  const generic={message:'If an account exists for that email, a password reset code has been sent.'}
  if(!user)return res.json(generic)
  const transport=mailer()
  if(!transport)return res.status(503).json({message:'Email service is not configured. Set SMTP details in server/.env.'})
  const otp=String(crypto.randomInt(100000,1000000))
  user.passwordResetToken=crypto.createHash('sha256').update(otp).digest('hex')
  user.passwordResetExpires=Date.now()+10*60*1000
  await user.save()
  await transport.sendMail({from:process.env.SMTP_FROM||process.env.SMTP_USER,to:user.email,subject:'Your Modern Living password reset code',text:`Your password reset code is ${otp}. It expires in 10 minutes. If you did not request this, ignore this email.`})
  return res.json(generic)
 }catch(e){console.error('Password reset email error:',e);return res.status(500).json({message:'Could not send password reset email.'})}
}
export async function resetPassword(req,res){
 try{
  const {email,code,password}=req.body||{}
  if(!email||!code||!password||String(password).length<8)return res.status(400).json({message:'Email, 6-digit code and a password of at least 8 characters are required.'})
  const hashed=crypto.createHash('sha256').update(String(code)).digest('hex')
  const user=await User.findOne({email:String(email).toLowerCase().trim(),passwordResetToken:hashed,passwordResetExpires:{$gt:Date.now()}}).select('+passwordResetToken +passwordResetExpires')
  if(!user)return res.status(400).json({message:'Invalid or expired reset code.'})
  user.password=await bcrypt.hash(password,12);user.passwordResetToken=undefined;user.passwordResetExpires=undefined
  await user.save()
  return res.json({message:'Password updated. You can now sign in.'})
 }catch{return res.status(500).json({message:'Could not reset password.'})}
}
