import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products as fallbackProducts } from '../data/products'
import api from '../api/axios'
const ShopContext = createContext(null)
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
export function ShopProvider({ children }) {
  const [products, setProducts] = useState(fallbackProducts)
  const [cart, setCart] = useState(() => read('ml-cart', []))
  const [wishlist, setWishlist] = useState(() => read('ml-wishlist', []))
  const [loadingProducts, setLoadingProducts] = useState(false)
  useEffect(() => { localStorage.setItem('ml-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('ml-wishlist', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => {
    let active = true
    setLoadingProducts(true)
    api.get('/products').then(({data}) => { if (active && Array.isArray(data.products) && data.products.length) setProducts(data.products) })
      .catch(() => {}).finally(() => { if (active) setLoadingProducts(false) })
    return () => { active = false }
  }, [])
  const addToCart = id => setCart(old => old.some(x => x.id === id) ? old.map(x => x.id === id ? {...x, qty:x.qty+1} : x) : [...old, {id, qty:1}])
  const changeQty = (id, qty) => setCart(old => qty <= 0 ? old.filter(x => x.id !== id) : old.map(x => x.id === id ? {...x, qty} : x))
  const removeFromCart = id => setCart(old => old.filter(x => x.id !== id))
  const toggleWishlist = id => setWishlist(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
  const cartItems = useMemo(() => cart.map(item => ({...item, product: products.find(p => String(p._id) === String(item.id))})).filter(x => x.product), [cart, products])
  const total = cartItems.reduce((sum, x) => sum + Number(x.product.price) * x.qty, 0)
  return <ShopContext.Provider value={{products, loadingProducts, cart, cartItems, total, wishlist, addToCart, changeQty, removeFromCart, toggleWishlist, setCart}}>{children}</ShopContext.Provider>
}
export const useShop = () => useContext(ShopContext)
