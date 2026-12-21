import {useEffect,useState} from 'react'
import {Link,useSearchParams} from 'react-router-dom'
import api from '../api/axios'
import { useShop } from '../context/ShopContext'
export default function PaymentResult(){
 const [params]=useSearchParams(),orderId=params.get('orderId'),cancelled=params.get('cancelled')
 const {setCart}=useShop()
 const [status,setStatus]=useState('Checking payment status…')
 useEffect(()=>{if(!orderId){setStatus('Order reference is missing.');return}
  let active=true;let attempts=0;let cartCleared=false
  const check=async()=>{try{const {data}=await api.get(`/orders/payment/${orderId}`);if(!active)return
   if(data.order.paymentStatus==='Paid'){setStatus('Payment confirmed. Your order is being processed.');if(!cartCleared){setCart([]);cartCleared=true}}
   else if(data.order.paymentStatus==='Failed')setStatus('Payment was not completed. You can contact support with your order reference.')
   else if(cancelled)setStatus('You returned from checkout. Payment is still pending or was cancelled.')
   else setStatus('Payment is awaiting PayHere confirmation. Refresh this page in a moment if you just paid.')
  }catch{if(active)setStatus('Unable to retrieve the order status. Please sign in and check My Orders.')}
  }
  check();const timer=setInterval(()=>{if(++attempts<6)check();else clearInterval(timer)},3000)
  return()=>{active=false;clearInterval(timer)}
 },[orderId,cancelled])
 return <main className="section page-content"><p className="eyebrow">PAYMENT UPDATE</p><h1>Thank you.</h1><p>{status}</p><p>Order reference: {orderId||'Unavailable'}</p><Link className="btn dark" to="/orders">View my orders</Link></main>
}
