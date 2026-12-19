import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products as fallbackProducts } from '../data/products'
import api from '../api/axios'
import { useToast } from './ToastContext'

const ShopContext = createContext(null)
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function ShopProvider({ children }) {
  const { showToast } = useToast()
  const [products, setProducts] = useState(fallbackProducts)
  const [cart, setCart] = useState(() => read('ml-cart', []))
  const [wishlist, setWishlist] = useState(() => read('ml-wishlist', []))
  const [loadingProducts, setLoadingProducts] = useState(false)

  useEffect(() => { localStorage.setItem('ml-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('ml-wishlist', JSON.stringify(wishlist)) }, [wishlist])

  useEffect(() => {
    let active = true
    setLoadingProducts(true)
    api.get('/products')
      .then(({ data }) => {
        console.log('Loaded products from API:', data.products?.length)
        if (active && Array.isArray(data.products) && data.products.length) {
          setProducts(data.products)
        }
      })
      .catch((err) => {
        console.error('Products API error:', err)
      })
      .finally(() => { if (active) setLoadingProducts(false) })
    return () => { active = false }
  }, [])

  const addToCart = (id) => {
    const product = products.find((p) => String(p._id) === String(id))
    setCart((old) =>
      old.some((x) => x.id === id)
        ? old.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
        : [...old, { id, qty: 1 }]
    )
    showToast(`${product ? product.name : 'Item'} added to bag`)
  }

  const changeQty = (id, qty) =>
    setCart((old) =>
      qty <= 0 ? old.filter((x) => x.id !== id) : old.map((x) => (x.id === id ? { ...x, qty } : x))
    )

  const removeFromCart = (id) => {
    setCart((old) => old.filter((x) => x.id !== id))
    showToast('Removed from bag', 'error')
  }

  const toggleWishlist = (id) => {
    const product = products.find((p) => String(p._id) === String(id))
    const exists = wishlist.includes(id)
    setWishlist((old) => (exists ? old.filter((x) => x !== id) : [...old, id]))
    showToast(
      exists
        ? `${product ? product.name : 'Item'} removed from wishlist`
        : `${product ? product.name : 'Item'} saved to wishlist`,
      exists ? 'error' : 'success'
    )
  }

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => ({ ...item, product: products.find((p) => String(p._id) === String(item.id)) }))
        .filter((x) => x.product),
    [cart, products]
  )

  const total = cartItems.reduce((sum, x) => sum + Number(x.product.price) * x.qty, 0)
  const cartCount = cartItems.reduce((sum, x) => sum + x.qty, 0)

  // Clean up stale/deleted product IDs from localStorage once API products load
  useEffect(() => {
    if (loadingProducts || !products.length) return
    const validIds = new Set(products.map((p) => String(p._id)))
    setCart((old) => {
      const cleaned = old.filter((x) => validIds.has(String(x.id)))
      return cleaned.length === old.length ? old : cleaned
    })
  }, [products, loadingProducts])

  return (
    <ShopContext.Provider
      value={{
        products,
        loadingProducts,
        cart,
        cartItems,
        cartCount,
        total,
        wishlist,
        addToCart,
        changeQty,
        removeFromCart,
        toggleWishlist,
        setCart,
      }}
    >
      {children}
    </ShopContext.Provider>
  )
}

export const useShop = () => useContext(ShopContext)