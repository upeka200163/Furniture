import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useShop } from '../context/ShopContext'
export default function Wishlist(){const {products,wishlist}=useShop(),items=products.filter(p=>wishlist.includes(String(p._id)));return <main className="section page-content"><p className="eyebrow">SAVED FOR LATER</p><h1>Your <em>wishlist.</em></h1>{items.length?<div className="shop-grid">{items.map(p=><ProductCard key={p._id} product={p}/>)}</div>:<div className="empty-state">Your wishlist is waiting for something lovely.<br/><Link className="under-link" to="/shop">Explore the collection</Link></div>}</main>}
