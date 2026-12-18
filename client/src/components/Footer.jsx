import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  ArrowUp,
  ArrowUpRight,
  ShieldCheck,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch(`${API_BASE}/api/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          message: data.message || "Could not subscribe. Please try again.",
        });
      } else {
        setStatus({
          type: "success",
          message: data.message || "Thank you for subscribing!",
        });
        setEmail("");
      }
    } catch {
      setStatus({
        type: "error",
        message: "Server unreachable. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer ml-footer">
      <div className="ml-footer-inner">
        <div className="ml-footer-grid">
          {/* Column 1: Brand, Bio & Social Media */}
          <div className="ml-footer-brand">
            <Link to="/" className="brand">
              <span className="brand-mark">M</span>
              <span>
                modern<span className="brand-light">living</span>
                <small>FURNITURE &amp; OBJECTS</small>
              </span>
            </Link>

            <p className="ml-footer-tagline">
              Make yourself <em>at home.</em>
            </p>
            <p className="ml-footer-desc">
              Thoughtfully crafted furniture and timeless objects designed to
              make every room feel calm, warm, and lived-in.
            </p>

            <div className="ml-social-links" aria-label="Social media">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                title="Pinterest"
              >
                {/* Clean Pinterest SVG icon */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 20l4-9" />
                  <path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="ml-footer-col">
            <h4>Explore</h4>
            <Link to="/shop">Shop collection</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/signin">My account</Link>
            <Link to="/cart">Shopping bag</Link>
            <Link to="/orders">Track orders</Link>
          </div>

          {/* Column 3: Contact */}
          <div className="ml-footer-col">
            <h4>Contact</h4>
            <a href="mailto:hello@modernliving.example" className="ml-contact-item">
              <Mail size={14} />
              <span>hello@modernliving.example</span>
            </a>
            <span className="ml-contact-item">
              <MapPin size={14} />
              <span>Colombo, Sri Lanka</span>
            </span>
            <span className="ml-contact-item">
              <Clock size={14} />
              <span>Mon – Sat · 9:00 AM – 6:00 PM</span>
            </span>
          </div>

          {/* Column 4: Newsletter (Connected to MongoDB) */}
          <div className="ml-footer-col ml-footer-newsletter">
            <h4>Stay in the loop</h4>
            <p>
              Early access to new collections, styling notes, and seasonal
              offers.
            </p>
            <form onSubmit={handleSubscribe} className="ml-footer-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
                disabled={loading}
              />
              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Join"}
                {!loading && <ArrowUpRight size={14} />}
              </button>
            </form>
            {status.message && (
              <span
                className={
                  status.type === "error"
                    ? "ml-footer-error"
                    : "ml-footer-success"
                }
              >
                {status.message}
              </span>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright, Trust Line & Back to Top */}
        <div className="footer-bottom ml-footer-bottom">
          <span>© {new Date().getFullYear()} Modern Living. All rights reserved.</span>

          <div className="ml-payment-trust">
            <ShieldCheck size={14} />
            <span>Secure payments via</span>
            <strong>PayHere</strong>
            <span className="ml-dot">·</span>
            <span>Visa</span>
            <span className="ml-dot">·</span>
            <span>Mastercard</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-back-to-top"
            aria-label="Back to top"
          >
            <ArrowUp size={13} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}