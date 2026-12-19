import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Heart, Truck, Star } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { useToast } from '../context/ToastContext'
import api from '../api/axios'
import { resolveProductImage, handleProductImageError } from '../utils/productImage'

const money = (n) => '$' + Number(n).toLocaleString('en-US')

export default function ProductDetails() {
  const { id } = useParams()
  const { products, addToCart, wishlist, toggleWishlist } = useShop()
  const { showToast } = useToast()
  const p = products.find((x) => String(x._id) === id)

  // Gallery state
  const mainImg = p ? resolveProductImage(p.image) : ''
  const galleryImages = p
    ? Array.isArray(p.images) && p.images.length
      ? p.images.map((img) => resolveProductImage(img))
      : [mainImg, '/assets/about-img.png', '/assets/banner.png']
    : []
  const [activeImage, setActiveImage] = useState(mainImg)

  // Reviews state
  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState(5)
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setActiveImage(mainImg)
  }, [mainImg])

  useEffect(() => {
    if (!id) return
    api
      .get(`/reviews/${id}`)
      .then(({ data }) => {
        if (Array.isArray(data.reviews)) setReviews(data.reviews)
      })
      .catch(() => {})
  }, [id])

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length).toFixed(1)
    : '0.0'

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

  return (
    <main className="section">
      <div className="product-detail">
        {/* Image Gallery with Hover Zoom */}
        <div className="detail-gallery">
          <div className="detail-image zoom-container">
            <img src={activeImage || mainImg} alt={p.name} className="zoom-image" onError={handleProductImageError} />
          </div>
          <div className="gallery-thumbs">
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
          </div>
        </div>

        {/* Product Info */}
        <div className="detail-copy">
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
            <span>
              {reviews.length ? `${avgRating} (${reviews.length} reviews)` : 'No reviews yet'}
            </span>
          </div>

          <b className="detail-price">{money(p.price)}</b>
          <p>{p.description}</p>
          <p className="detail-note">
            <Truck size={17} /> Complimentary delivery on selected orders
          </p>
          <button className="btn dark full" onClick={() => addToCart(String(p._id))}>
            Add to bag
          </button>
          <button className="btn outline full" onClick={() => toggleWishlist(String(p._id))}>
            <Heart size={17} />{' '}
            {wishlist.includes(String(p._id)) ? 'Remove from wishlist' : 'Add to wishlist'}
          </button>
          <div className="detail-perks">
            <span>Thoughtfully selected materials</span>
            <span>Careful delivery</span>
            <span>Friendly customer support</span>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="reviews-grid">
          <div className="reviews-list">
            <h2>Customer Reviews</h2>
            {reviews.length === 0 ? (
              <p className="reviews-empty">Be the first to review {p.name}.</p>
            ) : (
              reviews.map((r) => (
                <div key={r._id} className="review-card">
                  <div className="review-head">
                    <strong>{r.name}</strong>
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

          <form className="review-form" onSubmit={handleReviewSubmit}>
            <h3>Write a review</h3>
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
                      size={20}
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
                placeholder="Share your experience with this piece..."
              />
            </label>
            <button className="btn dark" type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit review'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}