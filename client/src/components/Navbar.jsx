import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { useAuth } from '../context/AuthContext'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const {cart, wishlist} = useShop()
  const {user, signOut} = useAuth()
  const count = cart.reduce((n, x) => n + x.qty, 0)
  const close = () => setOpen(false)
  return <><div className="announcement">Thoughtful design. <span>Complimentary delivery on selected orders</span></div>
    <header className="site-header">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark">M</span><span>modern<span className="brand-light">living</span><small>FURNITURE & OBJECTS</small></span></Link>
      <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
      <nav className={open?'main-nav open':'main-nav'}>
        <NavLink to="/" onClick={close}>Home</NavLink><NavLink to="/shop" onClick={close}>Collection</NavLink><a href="/#story" onClick={close}>Our story</a><a href="/#contact" onClick={close}>Contact</a>
        {user?.role === 'admin' && <NavLink to="/admin" onClick={close}>Admin</NavLink>}
      </nav>
      <div className="header-actions">
        <Link className="header-icon" to={user?'/account':'/signin'} aria-label="Account"><UserRound size={19}/></Link>
        <Link className="header-icon" to="/wishlist" aria-label="Wishlist"><Heart size={19}/><sup>{wishlist.length}</sup></Link>
        <Link className="bag-link" to="/cart"><ShoppingBag size={16}/> Bag <span>{count}</span></Link>
        {user && <button className="signout-link" onClick={signOut}>Sign out</button>}
      </div>
    </header></>
}
