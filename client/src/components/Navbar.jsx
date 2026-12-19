import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { useAuth } from '../context/AuthContext'

const CATEGORIES = [
  { label: 'All Products', to: '/shop', desc: 'Browse our complete collection' },
  { label: 'Living', to: '/shop?category=Living', desc: 'Sofas, loungers & calm essentials' },
  { label: 'Seating', to: '/shop?category=Seating', desc: 'Accent chairs, armchairs & stools' },
  { label: 'Tables', to: '/shop?category=Tables', desc: 'Dining, coffee & side tables' },
  { label: 'Bedroom', to: '/shop?category=Bedroom', desc: 'Bed frames, nightstands & comfort' },
  { label: 'Storage', to: '/shop?category=Storage', desc: 'Sideboards, shelves & cabinets' },
  { label: 'Lighting', to: '/shop?category=Lighting', desc: 'Pendant lamps & warm floor lights' },
  { label: 'Decor', to: '/shop?category=Decor', desc: 'Vases, mirrors & curated objects' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [accountOpen, setAccountOpen] = useState(false)

  const { cart, wishlist, products = [] } = useShop()
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  const nav = useNavigate()

  const searchInputRef = useRef(null)
  const accountRef = useRef(null)

  const count = cart.reduce((n, x) => n + x.qty, 0)
  const close = () => {
    setOpen(false)
    setAccountOpen(false)
    setSearchOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setAccountOpen(false)
    setSearchOpen(false)
  }, [pathname])

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [searchOpen])

  // Close Account dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Instant product suggestions
  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products
      .filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      )
      .slice(0, 5)
  }, [query, products])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = query.trim()
    setSearchOpen(false)
    setQuery('')
    nav(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop')
  }

  return (
    <>
      <div className="announcement">
        <span>Thoughtful design for everyday living</span>
        <i className="announcement-dot" />
        <strong>Complimentary delivery on selected orders</strong>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">M</span>
          <span className="brand-text">
            modern<span className="brand-light">living</span>
            <small>FURNITURE &amp; OBJECTS</small>
          </span>
        </Link>

        <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          <NavLink to="/" end onClick={close}>Home</NavLink>

          {/* Collection Mega-Dropdown */}
          <div className="nav-dropdown">
            <NavLink to="/shop" className="nav-dropdown-trigger" onClick={close}>
              Collection <ChevronDown size={13} className="nav-chevron" />
            </NavLink>
            <div className="mega-dropdown">
              <div className="mega-dropdown-inner">
                {CATEGORIES.map((cat) => (
                  <Link key={cat.label} to={cat.to} className="mega-item" onClick={close}>
                    <strong>{cat.label}</strong>
                    <span>{cat.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <a href="/#story" onClick={close}>Our story</a>
          <a href="/#contact" onClick={close}>Contact</a>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className="nav-admin-link" onClick={close}>Admin</NavLink>
          )}
        </nav>

        <div className="header-actions">
          {/* Live Search Trigger */}
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Search products"
            title="Search"
            onClick={() => {
              setSearchOpen(!searchOpen)
              setAccountOpen(false)
            }}
          >
            {searchOpen ? <X size={18} strokeWidth={1.7} /> : <Search size={18} strokeWidth={1.7} />}
          </button>

          {/* Account Dropdown Menu */}
          <div className="account-menu-wrap" ref={accountRef}>
            {user ? (
              <button
                type="button"
                className="header-icon-btn"
                aria-label="Account menu"
                aria-expanded={accountOpen}
                onClick={() => {
                  setAccountOpen(!accountOpen)
                  setSearchOpen(false)
                }}
              >
                <UserRound size={18} strokeWidth={1.7} />
              </button>
            ) : (
              <Link
                className="header-icon-btn"
                to="/signin"
                aria-label="Sign in"
                title="Sign in"
              >
                <UserRound size={18} strokeWidth={1.7} />
              </Link>
            )}

            {user && accountOpen && (
              <div className="account-dropdown">
                <div className="account-dropdown-head">
                  <strong>{user.name || 'Account'}</strong>
                  <span>{user.email}</span>
                </div>
                <Link to="/account" onClick={close}>
                  <UserRound size={14} /> My Profile
                </Link>
                <Link to="/orders" onClick={close}>
                  <Package size={14} /> My Orders
                </Link>
                <Link to="/wishlist" onClick={close}>
                  <Heart size={14} /> Wishlist ({wishlist.length})
                </Link>
                <button
                  type="button"
                  className="account-signout-btn"
                  onClick={() => {
                    signOut()
                    close()
                  }}
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            )}
          </div>

          <Link
            className="header-icon-btn"
            to="/wishlist"
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Heart size={18} strokeWidth={1.7} />
            {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </Link>

          <Link className="bag-link" to="/cart" aria-label="Shopping bag">
            <ShoppingBag size={15} strokeWidth={1.8} />
            <span className="bag-label">Bag</span>
            <span className="bag-count">{count}</span>
          </Link>

          <button
            type="button"
            className="mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Expandable Live Search Bar */}
        {searchOpen && (
          <div className="nav-search-panel">
            <form onSubmit={handleSearchSubmit} className="nav-search-form">
              <Search size={17} className="nav-search-icon" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sofas, chairs, decor..."
              />
              {query && (
                <button type="button" className="nav-search-clear" onClick={() => setQuery('')}>
                  <X size={15} />
                </button>
              )}
              <button type="submit" className="btn dark nav-search-submit">
                Search
              </button>
            </form>

            {suggestions.length > 0 && (
              <div className="nav-search-results">
                {suggestions.map((p) => (
                  <Link
                    key={p._id}
                    to={`/product/${p._id}`}
                    className="nav-search-item"
                    onClick={() => {
                      setSearchOpen(false)
                      setQuery('')
                    }}
                  >
                    <img src={p.image} alt={p.name} />
                    <div>
                      <strong>{p.name}</strong>
                      <span>{p.category}</span>
                    </div>
                    <b>LKR {Number(p.price).toLocaleString()}</b>
                  </Link>
                ))}
              </div>
            )}

            {query.trim() && suggestions.length === 0 && (
              <p className="nav-search-empty">No matching products found for "{query}".</p>
            )}
          </div>
        )}
      </header>
    </>
  )
}