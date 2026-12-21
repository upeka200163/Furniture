import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useShop } from '../context/ShopContext'

const SHOP_CATEGORIES = [
  'All',
  'Living',
  'Seating',
  'Tables',
  'Bedroom',
  'Storage',
  'Lighting',
  'Decor',
]

export default function Shop() {
  const { products, loadingProducts, catalogReady } = useShop()
  const [searchParams, setSearchParams] = useSearchParams()

  const urlCategory = searchParams.get('category') || 'All'
  const urlSearch = searchParams.get('search') || ''

  const maxAvailable = useMemo(
    () => Math.max(500, ...products.map((p) => Number(p.price) || 0)),
    [products]
  )

  const [category, setCategory] = useState(urlCategory)
  const [query, setQuery] = useState(urlSearch)
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(10000)
  const [inStockOnly, setInStockOnly] = useState(false)

  // Navbar Mega-Dropdown හෝ Live Search එකෙන් URL එක වෙනස් වුණාම Shop filters update කරන්න
  useEffect(() => {
    setCategory(urlCategory)
    setQuery(urlSearch)
  }, [urlCategory, urlSearch])

  const effectiveMax = maxPrice > maxAvailable ? maxAvailable : maxPrice

  const handleCategoryChange = (c) => {
    setCategory(c)
    const next = new URLSearchParams(searchParams)
    if (c === 'All') {
      next.delete('category')
    } else {
      next.set('category', c)
    }
    setSearchParams(next)
  }

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter((p) => {
      const matchCat =
        category === 'All' ||
        (p.category || '').toLowerCase() === category.toLowerCase()
      const matchSearch =
        !q ||
        `${p.name} ${p.category} ${p.description || ''}`.toLowerCase().includes(q)
      const matchPrice = Number(p.price) <= effectiveMax
      const matchStock = !inStockOnly || p.stock === undefined || Number(p.stock) > 0
      return matchCat && matchSearch && matchPrice && matchStock
    })

    if (sort === 'low') list.sort((a, b) => a.price - b.price)
    if (sort === 'high') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [products, category, query, sort, effectiveMax, inStockOnly])

  const resetFilters = () => {
    setCategory('All')
    setQuery('')
    setSort('featured')
    setMaxPrice(maxAvailable)
    setInStockOnly(false)
    setSearchParams({})
  }

  return (
    <main className="section shop-page">
      <div className="shop-banner">
        <p className="eyebrow">MADE FOR YOUR EVERYDAY</p>
        <h1>
          Find your <em>kind of comfort.</em>
        </h1>
        <p>Considered furniture for the spaces you call home.</p>
          {!loadingProducts && !catalogReady && (
            <p className="error-message" role="status">
              The live catalogue is unavailable. You can browse sample products, but shopping is temporarily disabled.
            </p>
          )}
      </div>

      <div className="shop-toolbar">
        <div className="filters">
          {SHOP_CATEGORIES.map((c) => (
            <button
              key={c}
              className={category.toLowerCase() === c.toLowerCase() ? 'active' : ''}
              onClick={() => handleCategoryChange(c)}
            >
              {c === 'All' ? 'All pieces' : c}
            </button>
          ))}
        </div>
        <div className="shop-tools">
          <label className="searchbox">
            <Search size={16} />
            <input
              placeholder="Search pieces..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      {/* Advanced Filters Bar */}
      <div className="advanced-filters">
        <div className="filter-label">
          <SlidersHorizontal size={14} />
          <span>Filters</span>
        </div>

        <label className="price-filter">
          <span>Max price: <strong>LKR {effectiveMax.toLocaleString('en-LK')}</strong></span>
          <input
            type="range"
            min={50}
            max={maxAvailable}
            step={10}
            value={effectiveMax}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </label>

        <label className="stock-toggle">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          <span>In stock only</span>
        </label>

        <button type="button" className="reset-filters-btn" onClick={resetFilters}>
          Reset
        </button>
      </div>

      <p className="result-count">
        {loadingProducts ? 'Loading products…' : `${shown.length} pieces`}
      </p>

      {shown.length ? (
        <div className="shop-grid">
          {shown.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          No products found. Try adjusting your filters.
        </div>
      )}
    </main>
  )
}