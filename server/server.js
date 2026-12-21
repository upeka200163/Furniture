import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import {connectDB} from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import newsletterRoutes from './routes/newsletterRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import couponRoutes from './routes/couponRoutes.js'
import inquiryRoutes from './routes/inquiryRoutes.js'

const app=express()
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || ['http://localhost:5173', 'https://modernlivin.netlify.app'], credentials: true }))
app.use(express.json({limit:'1mb'}))
app.use(express.urlencoded({extended:false}))
if(process.env.NODE_ENV!=='test')app.use(morgan('dev'))

app.use('/api/auth',rateLimit({windowMs:15*60*1000,max:100,standardHeaders:true,legacyHeaders:false}),authRoutes)
app.use('/api/products',productRoutes)
app.use('/api/orders',orderRoutes)
app.use('/api/newsletter',newsletterRoutes)
app.use('/api/reviews',reviewRoutes)
app.use('/api/coupons',couponRoutes)
app.use('/api/inquiries',inquiryRoutes)

app.get('/api/health',(req,res)=>res.json({status:'ok',service:'Modern Living API'}))
app.use((err,req,res,next)=>{
 if(res.headersSent)return next(err)
 console.error(err)
 const status=err.status||(
  err.name==='ValidationError'||err.name==='CastError'?400:
  err.code===11000?409:500
 )
 res.status(status).json({message:status>=500&&process.env.NODE_ENV==='production'?'Server error.':err.message||'Server error.'})
})

const port=process.env.PORT||5000
if(process.env.NODE_ENV!=='test')connectDB().then(()=>app.listen(port,()=>console.log(`API running at http://localhost:${port}`))).catch(err=>{console.error(err);process.exit(1)})

export default app
