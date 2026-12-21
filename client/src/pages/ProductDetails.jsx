import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { useToast } from '../context/ToastContext'
import ProductCard from '../components/ProductCard'
import api from '../api/axios'
import { resolveProductImage, handleProductImageError } from '../utils/productImage'

const money = (n) => 'LKR ' + Number(n).toLocaleString('en-LK', { minimumFractionDigits: 2 })

export default function ProductDetails() {
  const { id } = useParams()
  const { products, addToCart, wishlist, toggleWishlist, catalogReady, loadingProducts } = useShop()
  const { showToast } = useToast()
  const p = products.find((x) => String(x._id) === id)

  // Gallery state
  const mainImg = p ? resolveProductImage(p.image) : ''
  const galleryImages = p
    ? Array.isArray(p.images) && p.images.length
      ? p.images.map((img) => resolveProductImage(img))
      : [mainImg]
    : []
  const [activeImage, setActiveImage] = useState(mainImg)

  const availableStock = Math.max(0, Number(p?.stock) || 0)
  const isOutOfStock = availableStock <= 0
  const isLowStock = availableStock > 0 && availableStock <= 4

  // Quantity & Accordion state
  const [qty, setQty] = useState(1)
  const [openTab, setOpenTab] = useState('materials')

  // Reviews state
  const [reviews, setReviews] = useState([])
  const [reviewsError, setReviewsError] = useState('')
  const [rating, setRating] = useState(5)
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setActiveImage(mainImg)
    setQty(1)
  }, [id, mainImg])

  useEffect(() => {
    if (qty > availableStock && availableStock > 0) {
      setQty(availableStock)
    } else if (availableStock > 0 && qty < 1) {
      setQty(1)
    }
  }, [availableStock, qty])

  useEffect(() => {
    if (!id) return
    let active = true
    setReviews([])
    setReviewsError('')
    api
      .get(`/reviews/${id}`)
      .then(({ data }) => {
        if (active && Array.isArray(data.reviews)) setReviews(data.reviews)
      })
      .catch(() => {
        if (active) setReviewsError('Reviews could not be loaded. Please try again later.')
      })
    return () => { active = false }
  }, [id])

  const relatedProducts = useMemo(() => {
    if (!p) return []
    const sameCat = products.filter((item) => item.category === p.category && String(item._id) !== String(p._id))
    const others = products.filter((item) => item.category !== p.category && String(item._id) !== String(p._id))
    return [...sameCat, ...others].slice(0, 4)
  }, [products, p])

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length).toFixed(1)
    : '0.0'

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => Number(r.rating) === star).length
    const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0
    return { star, count, pct }
  })

  const handleAddToBag = () => {
    if (isOutOfStock) return
    for (let i = 0; i < qty; i += 1) {
      addToCart(String(p._id))
    }
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !comment.trim()) return
    setSubmitting(true)
    try {
      const { data } = await api.post('/reviews', {
        productId: String(p._id),
        name: name.trim(),
        rating,
        comment: comment.trim(),
      })
      setReviews((prev) => [data.review, ...prev])
      setName('')
      setComment('')
      setRating(5)
      showToast('Thank you! Your review has been posted.')
    } catch {
      showToast('Could not submit review. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  if (!p) return <main className="section empty-state">Product not found.</main>

  const accordions = [
    {
      id: 'materials',
      title: 'Materials & Craftsmanship',
      body: 'Built with kiln-dried solid timber framing and carefully selected, tactile upholstery designed to age gracefully with everyday use.',
    },
    {
      id: 'dimensions',
      title: 'Dimensions & Fit',
      body: 'Thoughtfully proportioned for both open living rooms and compact apartments. Allow 15–20 cm clearance around seating for comfortable movement.',
    },
    {
      id: 'delivery',
      title: 'Delivery & Returns',
      body: 'Carefully packaged and delivered straight to your room. Complimentary delivery on selected orders and easy 14-day returns in original condition.',
    },
  ]

  return (
    <main className="section pd-page">
      {/* Breadcrumb */}
      <nav className="pd-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Collection</Link>
        <span>/</span>
        <span>{p.category}</span>
        <span>/</span>
        <strong>{p.name}</strong>
      </nav>

      <div className="product-detail pd-layout">
        {/* Image Gallery with Hover Zoom */}
        <div className="detail-gallery">
          <div className="detail-image zoom-container pd-main-img">
            {p.tag && <span className="product-tag">{p.tag}</span>}
            <img
              src={activeImage || mainImg}
              alt={p.name}
              className="zoom-image"
              onError={handleProductImageError}
            />
          </div>
          {galleryImages.length > 1 && <div className="gallery-thumbs">
            {galleryImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`thumb-btn ${activeImage === img ? 'active' : ''}`}
                onClick={() => setActiveImage(img)}
                aria-label={`View image ${idx + 1}`}
              >
                <img src={img} alt={`${p.name} view ${idx + 1}`} onError={handleProductImageError} />
              </button>
            ))}
          </div>}
        </div>

        {/* Product Info */}
        <div className="detail-copy pd-info">
          <p className="eyebrow">{p.category.toUpperCase()} / MODERN LIVING</p>
          <h1>{p.name}</h1>

          <div className="rating-summary">
            <div className="stars-row">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={15}
                  fill={s <= Math.round(Number(avgRating)) ? '#9a7651' : 'none'}
                  color="#9a7651"
                />
              ))}
            </div>
            <a href="#reviews-section" className="pd-review-link">
              {reviews.length ? `${avgRating} (${reviews.length} reviews)` : 'Be the first to review'}
            </a>
          </div>

          <b className="detail-price">{money(p.price)}</b>
          <p className="pd-desc">{p.description}</p>

          {/* Inventory is tracked per product; do not imply unconfigured variants. */}
          <div className="pd-variant-block">
            <div className="pd-variant-head">
              <span>Availability</span>
              <span
                className={`pd-stock-badge ${
                  isOutOfStock ? 'out' : isLowStock ? 'low' : 'in'
                }`}
              >
                <i />
                {isOutOfStock
                  ? 'Out of stock'
                  : isLowStock
                    ? `Low stock · ${availableStock} left`
                    : `In stock · ${availableStock} available`}
              </span>
            </div>
          </div>

          {/* Quantity + Add to Bag */}
          <div className="pd-purchase-row">
            <div className="pd-qty-box" aria-label="Quantity selector">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={isOutOfStock || qty <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{isOutOfStock ? 0 : qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(availableStock, q + 1))}
                disabled={isOutOfStock || qty >= availableStock}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="btn dark pd-add-btn"
              onClick={handleAddToBag}
              disabled={!catalogReady || isOutOfStock}
            >
              {!catalogReady
                ? loadingProducts ? 'Loading inventory…' : 'Shopping unavailable'
                : isOutOfStock ? 'Out of stock' : `Add to bag — ${money(Number(p.price) * qty)}`}
            </button>
          </div>

          <button
            type="button"
            className="btn outline full pd-wish-btn"
            onClick={() => toggleWishlist(String(p._id))}
          >
            <Heart
              size={16}
              fill={wishlist.includes(String(p._id)) ? '#a26c57' : 'none'}
              color={wishlist.includes(String(p._id)) ? '#a26c57' : 'currentColor'}
            />
            {wishlist.includes(String(p._id)) ? 'Saved to wishlist' : 'Add to wishlist'}
          </button>

          {/* Trust Bar */}
          <div className="pd-trust-grid">
            <div><Truck size={16} /> <span>Complimentary delivery on selected orders</span></div>
            <div><ShieldCheck size={16} /> <span>2-year craftsmanship warranty</span></div>
            <div><RotateCcw size={16} /> <span>14-day easy returns</span></div>
          </div>

          {/* Expandable Details Accordions */}
          <div className="pd-accordions">
            {accordions.map((item) => {
              const isOpen = openTab === item.id
              return (
                <div key={item.id} className={`pd-acc-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="pd-acc-trigger"
                    onClick={() => setOpenTab(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.title}</span>
                    <ChevronDown size={16} />
                  </button>
                  {isOpen && <p className="pd-acc-body">{item.body}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Upgraded Reviews Section */}
      <section className="reviews-section" id="reviews-section">
        <div className="reviews-pro-grid">
          <div className="reviews-list">
            <div className="reviews-heading">
              <p className="eyebrow">CUSTOMER FEEDBACK</p>
              <h2>Customer Reviews</h2>
            </div>

            {/* Rating Summary Box */}
            <div className="reviews-summary-box">
              <div className="reviews-score">
                <strong>{avgRating}</strong>
                <div className="stars-row">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={14}
                      fill={s <= Math.round(Number(avgRating)) ? '#9a7651' : 'none'}
                      color="#9a7651"
                    />
                  ))}
                </div>
                <small>{reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</small>
              </div>
              <div className="reviews-bars">
                {ratingBreakdown.map(({ star, count, pct }) => (
                  <div key={star} className="review-bar-row">
                    <span>{star}★</span>
                    <div className="review-bar-track">
                      <div className="review-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <small>{count}</small>
                  </div>
                ))}
              </div>
            </div>

            {reviewsError ? (
              <p className="error-message" role="status">{reviewsError}</p>
            ) : reviews.length === 0 ? (
              <div className="reviews-empty-card">
                <p>No reviews yet. Be the first to share your thoughts on <strong>{p.name}</strong>.</p>
              </div>
            ) : (
              reviews.map((r) => (
                <div key={r._id} className="review-card-pro">
                  <div className="review-head">
                    <div className="review-author">
                      <span className="review-avatar">{(r.name || 'G')[0].toUpperCase()}</span>
                      <div>
                        <strong>{r.name}</strong>
                        <small>Customer review</small>
                      </div>
                    </div>
                    <div className="stars-row">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={13}
                          fill={s <= r.rating ? '#9a7651' : 'none'}
                          color="#9a7651"
                        />
                      ))}
                    </div>
                  </div>
                  <p>{r.comment}</p>
                </div>
              ))
            )}
          </div>

          <form className="review-form-pro" onSubmit={handleReviewSubmit}>
            <h3>Write a review</h3>
            <p className="review-form-sub">How has {p.name} fit into your space?</p>
            <label>
              Your name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Upeka"
              />
            </label>
            <label>
              Rating
              <div className="star-picker">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    aria-label={`${s} star`}
                  >
                    <Star
                      size={22}
                      fill={s <= rating ? '#9a7651' : 'none'}
                      color="#9a7651"
                    />
                  </button>
                ))}
              </div>
            </label>
            <label>
              Your review
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with comfort, finish, and delivery..."
              />
            </label>
            <button className="btn dark full" type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit review'}
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pd-related">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED FOR YOU</p>
              <h2>You may also <em>like.</em></h2>
            </div>
            <Link className="under-link" to="/shop">View all pieces</Link>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}