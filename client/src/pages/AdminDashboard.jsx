import { useEffect, useMemo, useState } from 'react'
import { Download, Mail, Trash2, CheckCircle, AlertTriangle } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'

const empty = { name: '', category: 'Living', price: '', description: '', image: '/assets/p1.png', stock: '1' }
const nextOrderStatuses = {
  Pending: ['Processing', 'Cancelled'],
  Processing: ['Shipped', 'Cancelled'],
  Shipped: ['Delivered'],
  Delivered: [],
  Cancelled: [],
}

function availableOrderStatuses(order) {
  return [
    order.status,
    ...(nextOrderStatuses[order.status] || []).filter((status) => {
      if (status === 'Processing' && order.paymentMethod === 'PayHere') {
        return order.paymentStatus === 'Paid'
      }
      if (status === 'Cancelled') {
        return order.paymentStatus !== 'Paid' &&
          (order.paymentMethod !== 'PayHere' || order.paymentStatus === 'Failed')
      }
      return true
    }),
  ]
}

export default function AdminDashboard() {
  const { showToast } = useToast()
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [subscribers, setSubscribers] = useState([])
  const [inquiries, setInquiries] = useState([])
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')

  async function load() {
    try {
      const [p, o, s, i] = await Promise.all([
        api.get('/products'),
        api.get('/orders'),
        api.get('/newsletter'),
        api.get('/inquiries'),
      ])
      setProducts(p.data.products || [])
      setOrders(o.data.orders || [])
      setSubscribers(s.data.subscribers || [])
      setInquiries(i.data.inquiries || [])
      setMessage('')
    } catch (e) {
      setMessage(e.response?.data?.message || 'Admin data could not be loaded.')
    }
  }

  useEffect(() => { load() }, [])

  // Analytics calculations
  const analytics = useMemo(() => {
    const sales = orders.filter((o) =>
      o.status !== 'Cancelled' &&
      (o.paymentStatus === 'Paid' || (o.paymentMethod === 'Cash on delivery' && o.status === 'Delivered'))
    )
    const totalRevenue = sales.reduce((sum, o) => sum + Number(o.totalPrice || 0), 0)
    const lowStock = products.filter(p => Number(p.stock ?? 5) <= 2)
    const unreadInquiries = inquiries.filter(i => !i.isRead).length

    // Group revenue by date for chart
    const byDate = {}
    sales.forEach(o => {
      const day = new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      byDate[day] = (byDate[day] || 0) + Number(o.totalPrice || 0)
    })
    const chartData = Object.entries(byDate).map(([date, revenue]) => ({ date, revenue })).slice(-7)

    return { totalRevenue, lowStock, unreadInquiries, chartData }
  }, [orders, products, inquiries])

  async function add(e) {
    e.preventDefault()
    try {
      await api.post('/products', { ...form, price: Number(form.price), stock: Number(form.stock) })
      setForm(empty)
      showToast('Product added successfully!')
      load()
    } catch (e) {
      showToast(e.response?.data?.message || 'Unable to add product.', 'error')
    }
  }

  async function updateStatus(id, status) {
    try {
      await api.patch(`/orders/${id}/status`, { status })
      showToast(`Order marked as ${status}`)
      load()
    } catch (e) {
      showToast(e.response?.data?.message || 'Unable to update order.', 'error')
    }
  }

  async function markInquiryRead(id) {
    try {
      await api.patch(`/inquiries/${id}/read`)
      load()
    } catch {
      showToast('Could not update inquiry.', 'error')
    }
  }

  async function deleteInquiry(id) {
    try {
      await api.delete(`/inquiries/${id}`)
      showToast('Inquiry deleted')
      load()
    } catch {
      showToast('Could not delete inquiry.', 'error')
    }
  }

  async function deleteSubscriber(id) {
    try {
      await api.delete(`/newsletter/${id}`)
      showToast('Subscriber removed')
      load()
    } catch {
      showToast('Could not remove subscriber.', 'error')
    }
  }

  function exportSubscribersCSV() {
    if (!subscribers.length) return showToast('No subscribers to export.', 'error')
    const rows = [
      ['Email', 'Subscribed Date'],
      ...subscribers.map(s => [s.email, new Date(s.createdAt).toLocaleDateString()]),
    ]
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'modern-living-subscribers.csv'
    link.click()
    URL.revokeObjectURL(url)
    showToast('Subscribers CSV exported!')
  }

  return (
    <main className="section page-content">
      <p className="eyebrow">STORE MANAGEMENT</p>
      <h1>Admin <em>dashboard.</em></h1>
      {message && <p className="error-message">{message}</p>}

      {/* KPI Summary Cards */}
      <div className="admin-kpi-grid">
        <div className="kpi-card">
          <span>Total Revenue</span>
          <strong>LKR {analytics.totalRevenue.toLocaleString('en-LK')}</strong>
        </div>
        <div className="kpi-card">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div className="kpi-card">
          <span>Newsletter Subscribers</span>
          <strong>{subscribers.length}</strong>
        </div>
        <div className="kpi-card">
          <span>Unread Inquiries</span>
          <strong>{analytics.unreadInquiries}</strong>
        </div>
      </div>

      {/* Sales Analytics Chart */}
      <section className="admin-panel">
        <h2>Sales Overview</h2>
        {analytics.chartData.length ? (
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={analytics.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#dad6cc" />
                <XAxis dataKey="date" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#303229" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="reviews-empty">No sales data yet. Orders will appear here automatically.</p>
        )}
      </section>

      {/* Low Stock Alert */}
      {analytics.lowStock.length > 0 && (
        <section className="admin-panel" style={{ borderLeft: '4px solid #c2a27c' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertTriangle size={18} color="#9a7651" /> Low Stock Alerts ({analytics.lowStock.length})
          </h2>
          {analytics.lowStock.map(p => (
            <div className="admin-row" key={p._id}>
              <span>{p.name}</span>
              <strong style={{ color: '#a34135' }}>{p.stock} left</strong>
            </div>
          ))}
        </section>
      )}

      {/* Products & Add Form */}
      <div className="admin-grid">
        <section className="admin-panel">
          <h2>Add a product</h2>
          <form className="checkout-form" onSubmit={add}>
            {[['name', 'Product name'], ['price', 'Price'], ['description', 'Description'], ['image', 'Image path'], ['stock', 'Stock']].map(([name, label]) => (
              <label key={name}>
                {label}
                <input required name={name} value={form[name]} onChange={e => setForm({ ...form, [name]: e.target.value })} />
              </label>
            ))}
            <label>Category
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                <option>Living</option>
                <option>Seating</option>
                <option>Tables</option>
                <option>Bedroom</option>
                <option>Storage</option>
                <option>Lighting</option>
                <option>Decor</option>
              </select>
            </label>
            <button className="btn dark">Save product</button>
          </form>
        </section>

        <section className="admin-panel">
          <h2>Products ({products.length})</h2>
          {products.map(p => (
            <div className="admin-row" key={p._id}>
              <span>{p.name}</span>
              <b>LKR {Number(p.price).toLocaleString('en-LK', { minimumFractionDigits: 2 })}</b>
            </div>
          ))}
        </section>
      </div>

      {/* Customer Orders */}
      <section className="admin-panel admin-orders">
        <h2>Customer orders ({orders.length})</h2>
        {orders.map(o => (
          <div className="admin-row" key={o._id}>
            <span>#{o._id.slice(-7).toUpperCase()} · {o.user?.name || 'Customer'} · LKR {Number(o.totalPrice).toLocaleString('en-LK', { minimumFractionDigits: 2 })} · {o.paymentMethod} / {o.paymentStatus}</span>
            <select value={o.status} onChange={e => updateStatus(o._id, e.target.value)}>
              {availableOrderStatuses(o).map(status => <option key={status}>{status}</option>)}
            </select>
          </div>
        ))}
      </section>

      {/* Contact Inquiries Manager */}
      <section className="admin-panel">
        <h2>Contact Inquiries ({inquiries.length})</h2>
        {inquiries.length === 0 ? (
          <p className="reviews-empty">No customer inquiries yet.</p>
        ) : (
          inquiries.map(inq => (
            <div className="admin-row" key={inq._id} style={{ flexWrap: 'wrap', gap: 10 }}>
              <div style={{ maxWidth: '65%' }}>
                <strong>{inq.name} {!inq.isRead && <span style={{ color: '#9a7651', fontSize: 10 }}>(NEW)</span>}</strong>
                <div style={{ fontSize: 11, color: '#6b685f' }}>{inq.email} · <em>{inq.topic}</em></div>
                <p style={{ margin: '6px 0 0', fontSize: 12 }}>{inq.message}</p>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <a className="btn outline" style={{ padding: '6px 10px', fontSize: 10 }} href={`mailto:${inq.email}?subject=Re: ${inq.topic}`}>
                  <Mail size={12} /> Reply
                </a>
                {!inq.isRead && (
                  <button type="button" className="btn outline" style={{ padding: '6px 10px', fontSize: 10 }} onClick={() => markInquiryRead(inq._id)}>
                    <CheckCircle size={12} /> Read
                  </button>
                )}
                <button type="button" className="btn outline" style={{ padding: '6px 10px', fontSize: 10, color: '#a34135' }} onClick={() => deleteInquiry(inq._id)}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Newsletter Subscribers + CSV Export */}
      <section className="admin-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0 }}>Newsletter Subscribers ({subscribers.length})</h2>
          <button type="button" className="btn outline" style={{ padding: '8px 14px', fontSize: 11 }} onClick={exportSubscribersCSV}>
            <Download size={14} /> Export CSV
          </button>
        </div>
        {subscribers.length === 0 ? (
          <p className="reviews-empty">No subscribers yet.</p>
        ) : (
          subscribers.map(s => (
            <div className="admin-row" key={s._id}>
              <span>{s.email}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <small style={{ color: '#858178' }}>{new Date(s.createdAt).toLocaleDateString()}</small>
                <button type="button" className="remove" onClick={() => deleteSubscriber(s._id)} aria-label="Delete subscriber">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  )
}