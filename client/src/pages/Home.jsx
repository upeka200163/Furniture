import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Headphones,
  Mail,
  MapPin,
  ShieldCheck,
  Sofa,
  Truck,
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useShop } from '../context/ShopContext'
import { useToast } from '../context/ToastContext'
import api from '../api/axios'

export default function Home() {
  const { products } = useShop()
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE ART OF LIVING WELL</p>
          <h1>Make room for<br /><em>beautiful living.</em></h1>
          <p className="hero-desc">Furniture with a sense of purpose. Discover considered pieces that bring warmth, character and comfort to the everyday.</p>
          <div className="hero-actions">
            <Link className="btn dark" to="/shop">Explore collection <ArrowUpRight size={17} /></Link>
            <a className="quiet-link" href="#story">Our philosophy <ArrowRight size={16} /></a>
          </div>
          <div className="hero-note"><i />Designed for real life. Made to feel like home.</div>
        </div>
        <div className="hero-visual">
          <img src="/assets/background-img.png" alt="Warm contemporary living room" />
          <div className="hero-stamp"><span>TIMELESS</span><b>by design</b><span>EST. 2025</span></div>
        </div>
      </section>

      <section className="trust-strip">
        <div><Sofa /><b>Thoughtful quality</b><small>Made to be lived in</small></div>
        <div><Truck /><b>Delivery, made easy</b><small>Carefully delivered to you</small></div>
        <div><Headphones /><b>Here to help</b><small>Real people, real support</small></div>
        <div><ShieldCheck /><b>Shop with confidence</b><small>Simple, clear service</small></div>
      </section>

      <section className="section" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow">THE COLLECTION</p><h2>Pieces to <em>come home to.</em></h2></div>
          <p>From quiet corners to shared moments, find the pieces that make a space yours.</p>
        </div>
        <div className="product-grid">{products.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)}</div>
        <div className="center"><Link className="btn outline" to="/shop">View the full collection <ArrowUpRight size={16} /></Link></div>
      </section>

      <section className="editorial" id="story">
        <img src="/assets/about-img.png" alt="Furniture and interior details" />
        <div>
          <p className="eyebrow">A MORE CONSIDERED HOME</p>
          <h2>Less, but better.<br /><em>Always meaningful.</em></h2>
          <p>We believe the best spaces aren't simply decorated — they're collected over time. Our approach pairs clean silhouettes, tactile materials and everyday function to create furniture that feels at home in your life.</p>
          <Link className="under-link" to="/shop">Get to know our collection <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="feature-band">
        <div>
          <p className="eyebrow">THE MODERN LIVING EDIT</p>
          <h2>Spaces that tell<br /><em>your story.</em></h2>
          <p>Ideas, textures and little details to help make your place feel unmistakably yours.</p>
          <Link className="btn light" to="/shop">Find your inspiration <ArrowUpRight size={16} /></Link>
        </div>
        <img src="/assets/banner.png" alt="Modern furniture inspiration" />
      </section>

      {/* Upgraded Luxury Contact Section */}
      <section className="contact-pro section" id="contact">
        <div className="contact-pro-info">
          <p className="eyebrow">LET'S TALK</p>
          <h2>Good spaces start<br /><em>with a conversation.</em></h2>
          <p className="contact-pro-lead">
            Need help choosing the right piece, custom finishes, or delivery details? Our design team is here to assist you.
          </p>

          <div className="contact-details-list">
            <div className="contact-detail-item">
              <span className="contact-detail-icon"><Mail size={16} /></span>
              <div>
                <small>Direct Email</small>
                <a href="mailto:hello@modernliving.example">hello@modernliving.example</a>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-detail-icon"><Clock size={16} /></span>
              <div>
                <small>Studio Hours</small>
                <span>Mon – Sat, 9:00 AM – 6:00 PM</span>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-detail-icon"><MapPin size={16} /></span>
              <div>
                <small>Showroom &amp; Consultations</small>
                <span>Colombo, Sri Lanka · By appointment</span>
              </div>
            </div>
          </div>
        </div>

        <ContactForm />
      </section>
    </main>
  )
}

function ContactForm() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' })
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const { data } = await api.post('/inquiries', form)
      showToast(data.message || 'Enquiry sent! We will reply shortly.')
      setForm({ name: '', email: '', topic: '', message: '' })
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not send enquiry.', 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="contact-card-wrap">
      <form className="contact-form-pro" onSubmit={submit}>
        <div className="contact-form-head">
          <h3>Send us an enquiry</h3>
          <p>Share a few details and we will get back to you within 24 hours.</p>
        </div>

        <div className="form-row">
          <label>
            Your name
            <input
              required
              minLength="2"
              placeholder="e.g. Kasun Perera"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </label>
        </div>

        <label>
          How can we help?
          <select
            required
            value={form.topic}
            onChange={e => setForm({ ...form, topic: e.target.value })}
          >
            <option value="" disabled>Choose a topic</option>
            <option>Product enquiry</option>
            <option>Order support</option>
            <option>Delivery question</option>
            <option>Interior consultation</option>
            <option>Something else</option>
          </select>
        </label>

        <label>
          Your message
          <textarea
            required
            minLength="10"
            rows="4"
            placeholder="Tell us about your space, piece, or question..."
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
        </label>

        <button className="btn dark contact-submit-btn" disabled={busy}>
          {busy ? 'Sending enquiry...' : 'Send enquiry'} <ArrowUpRight size={16} />
        </button>

        <p className="contact-privacy-note">
          We respect your privacy and will only use your details to respond to this enquiry.
        </p>
      </form>
    </div>
  )
}