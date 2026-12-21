import { Heart, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'
import { resolveProductImage, handleProductImageError } from '../utils/productImage'

const money = n => 'LKR ' + Number(n).toLocaleString('en-LK', { minimumFractionDigits: 2 })

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist, catalogReady, loadingProducts } = useShop()
  const id = String(product._id)
  const saved = wishlist.includes(id)
  const remoteImage = (product.image || '').startsWith('http://') || (product.image || '').startsWith('https://')

  return (
    <article className="product-card">
      <div className="product-image">
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className={saved ? 'heart-btn saved' : 'heart-btn'}
          onClick={() => toggleWishlist(id)}
          aria-label="Toggle wishlist"
          type="button"
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <Link to={`/product/${id}`}>
          <img
            className={remoteImage ? 'product-photo product-photo--scene' : 'product-photo product-photo--cutout'}
            src={resolveProductImage(product.image)}
            alt={product.name}
            loading="lazy"
            onError={handleProductImageError}
          />
        </Link>
      </div>
      <div className="product-meta">
        <Link to={`/product/${id}`}><h3>{product.name}</h3></Link>
        <b>{money(product.price)}</b>
      </div>
      <p className="product-category">{product.category} · Modern Living collection</p>
      <div className="product-actions">
        <Link to={`/product/${id}`}>View details <ArrowUpRight size={14} /></Link>
        <button
          type="button"
          onClick={() => addToCart(id)}
          disabled={!catalogReady}
          title={!catalogReady ? 'Live inventory is unavailable' : undefined}
        >
          {catalogReady ? 'Add to bag +' : loadingProducts ? 'Loading…' : 'Unavailable'}
        </button>
      </div>
    </article>
  )
}
