import Product from '../models/Product.js'
export async function listProducts(req,res){
 const filter={isActive:true}
 if(req.query.category)filter.category=req.query.category
 if(req.query.search){
  const search=String(req.query.search).trim().slice(0,100)
  const escaped=search.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
  if(escaped)filter.name={$regex:escaped,$options:'i'}
 }
 const products=await Product.find(filter).sort({createdAt:-1})
 res.json({products})
}
export async function getProduct(req,res){const p=await Product.findOne({_id:req.params.id,isActive:true});if(!p)return res.status(404).json({message:'Product not found.'});res.json({product:p})}
export async function createProduct(req,res){const p=await Product.create(req.body);res.status(201).json({product:p})}
export async function updateProduct(req,res){const p=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!p)return res.status(404).json({message:'Product not found.'});res.json({product:p})}
export async function deleteProduct(req,res){const p=await Product.findByIdAndUpdate(req.params.id,{isActive:false},{new:true});if(!p)return res.status(404).json({message:'Product not found.'});res.json({message:'Product archived.'})}
