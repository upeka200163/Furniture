import { Heart, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'
const money = n => '$' + Number(n).toLocaleString('en-US')
export default function ProductCard({product}) {
  const {addToCart, wishlist, toggleWishlist} = useShop()
  const id = String(product._id)
  const saved = wishlist.includes(id)
  return <article className="product-card"><div className="product-image">
    {product.tag && <span className="product-tag">{product.tag}</span>}
    <button className={saved?'heart-btn saved':'heart-btn'} onClick={()=>toggleWishlist(id)} aria-label="Toggle wishlist"><Heart size={18} fill={saved?'currentColor':'none'}/></button>
    <Link to={`/product/${id}`}><img src={product.image?.startsWith('/')?product.image:`/assets/${product.image}`} alt={product.name} loading="lazy"/></Link>
  </div><div className="product-meta"><Link to={`/product/${id}`}><h3>{product.name}</h3></Link><b>{money(product.price)}</b></div>
  <p className="product-category">{product.category} · Modern Living collection</p>
  <div className="product-actions"><Link to={`/product/${id}`}>View details <ArrowUpRight size={14}/></Link><button onClick={()=>addToCart(id)}>Add to bag +</button></div></article>
}
