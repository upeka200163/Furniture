import jwt from 'jsonwebtoken'
import User from '../models/User.js'
export async function protect(req,res,next){
 try{
  const header=req.headers.authorization
  if(!header?.startsWith('Bearer '))return res.status(401).json({message:'Authentication required.'})
  const token=header.split(' ')[1]
  let decoded
  try { decoded=jwt.verify(token,process.env.JWT_SECRET) }
  catch { return res.status(401).json({message:'Invalid or expired authentication token.'}) }
  const user=await User.findById(decoded.id).select('-password')
  if(!user)return res.status(401).json({message:'Account no longer exists.'})
  req.user=user;next()
 }catch(error){next(error)}
}
export function adminOnly(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({message:'Administrator access required.'});next()}
