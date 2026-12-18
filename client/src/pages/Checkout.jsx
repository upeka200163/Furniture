import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useShop } from '../context/ShopContext'
const money=n=>'LKR '+Number(n).toLocaleString('en-LK',{minimumFractionDigits:2})
export default function Checkout(){
 const {cartItems,total,setCart}=useShop(),nav=useNavigate()
 const [form,setForm]=useState({fullName:'',phone:'',address:'',city:'',postalCode:''})
 const [method,setMethod]=useState('PayHere'),[error,setError]=useState(''),[busy,setBusy]=useState(false)
 const change=e=>setForm({...form,[e.target.name]:e.target.value})
 async function submit(e){
  e.preventDefault();if(!cartItems.length)return setError('Your shopping bag is empty.')
  setBusy(true);setError('')
  try{
   const payload={items:cartItems.map(x=>({product:x.id,quantity:x.qty})),shippingAddress:form}
   if(method==='PayHere'){
    const {data}=await api.post('/orders/checkout/payhere',payload)
    setCart([])
    const formEl=document.createElement('form');formEl.method='POST';formEl.action=data.paymentUrl
    Object.entries(data.payload).forEach(([key,value])=>{const input=document.createElement('input');input.type='hidden';input.name=key;input.value=String(value);formEl.appendChild(input)})
    document.body.appendChild(formEl);formEl.submit()
   }else{
    await api.post('/orders', {...payload,paymentMethod:'Cash on delivery'})
    setCart([]);nav('/account',{state:{orderPlaced:true}})
   }
  }catch(err){setError(err.response?.data?.message||'Could not start checkout. Check your details and server connection.');setBusy(false)}
 }
 if(!cartItems.length)return <main className="section empty-state">Your bag is empty. <Link to="/shop">Explore products</Link></main>
 return <main className="section page-content"><p className="eyebrow">ALMOST HOME</p><h1>Checkout.</h1><div className="checkout-layout"><form className="checkout-form" onSubmit={submit}>
 <h2>Delivery details</h2>
 <label>Full name<input name="fullName" required value={form.fullName} onChange={change}/></label>
 <label>Phone number<input name="phone" required value={form.phone} onChange={change} placeholder="+94"/></label>
 <label>Delivery address<textarea name="address" required rows="3" value={form.address} onChange={change}/></label>
 <div className="form-row"><label>City<input name="city" required value={form.city} onChange={change}/></label><label>Postal code<input name="postalCode" required value={form.postalCode} onChange={change}/></label></div>
 <h2>Payment method</h2>
 <label className="payment-choice"><input type="radio" name="payment" value="PayHere" checked={method==='PayHere'} onChange={e=>setMethod(e.target.value)}/> PayHere — Online payment (LKR)</label>
 <label className="payment-choice"><input type="radio" name="payment" value="COD" checked={method==='COD'} onChange={e=>setMethod(e.target.value)}/> Cash on delivery</label>
 {error&&<p className="error-message">{error}</p>}
 <button className="btn dark full" disabled={busy}>{busy?'Processing…':method==='PayHere'?'Continue to PayHere':'Place cash-on-delivery order'}</button>
 <small className="demo-note">Online payments are confirmed only after the verified PayHere server notification is received.</small>
 </form><div className="checkout-summary"><h2>Order summary</h2>{cartItems.map(x=><p key={x.id}>{x.product.name} × {x.qty}<b>{money(x.product.price*x.qty)}</b></p>)}<div className="subtotal"><span>Total</span><b>{money(total)}</b></div></div></div></main>
}
