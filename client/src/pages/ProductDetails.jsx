import { useParams } from 'react-router-dom'
import { Heart, Truck } from 'lucide-react'
import { useShop } from '../context/ShopContext'
const money=n=>'$'+Number(n).toLocaleString('en-US')
export default function ProductDetails(){
 const {id}=useParams(),{products,addToCart,wishlist,toggleWishlist}=useShop(),p=products.find(x=>String(x._id)===id)
 if(!p)return <main className="section empty-state">Product not found.</main>
 return <main className="section product-detail"><div className="detail-image"><img src={p.image?.startsWith('/')?p.image:`/assets/${p.image}`} alt={p.name}/></div><div className="detail-copy"><p className="eyebrow">{p.category.toUpperCase()} / MODERN LIVING</p><h1>{p.name}</h1><b className="detail-price">{money(p.price)}</b><p>{p.description}</p><p className="detail-note"><Truck size={17}/> Complimentary delivery on selected orders</p><button className="btn dark full" onClick={()=>addToCart(String(p._id))}>Add to bag</button><button className="btn outline full" onClick={()=>toggleWishlist(String(p._id))}><Heart size={17}/> {wishlist.includes(String(p._id))?'Remove from wishlist':'Add to wishlist'}</button><div className="detail-perks"><span>Thoughtfully selected materials</span><span>Careful delivery</span><span>Friendly customer support</span></div></div></main>
}
