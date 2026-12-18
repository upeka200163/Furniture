import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import api from '../api/axios'
import { useToast } from '../context/ToastContext'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  const { showToast } = useToast()

  useEffect(() => {
    api.get('/orders/my')
      .then((r) => setOrders(r.data.orders || []))
      .catch((e) => setError(e.response?.data?.message || 'Unable to load orders.'))
  }, [])

  async function downloadInvoice(orderId) {
    try {
      const res = await api.get(`/orders/${orderId}/invoice`, { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `ModernLiving-Invoice-${orderId.slice(-7).toUpperCase()}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      showToast('Invoice PDF downloaded!')
    } catch {
      showToast('Could not download invoice.', 'error')
    }
  }

  return (
    <main className="section page-content">
      <p className="eyebrow">ORDER HISTORY</p>
      <h1>My <em>orders.</em></h1>
      {error && <p className="error-message">{error}</p>}
      {orders.length ? (
        orders.map((o) => (
          <article className="order-card" key={o._id}>
            <div>
              <b>Order #{o._id.slice(-7).toUpperCase()}</b>
              <span>{new Date(o.createdAt).toLocaleDateString()}</span>
            </div>
            <div style={{ justifyItems: 'end' }}>
              <b>LKR {Number(o.totalPrice).toLocaleString('en-LK', { minimumFractionDigits: 2 })}</b>
              <span className="status">{o.status}</span>
              <button
                type="button"
                className="btn outline"
                style={{ padding: '7px 12px', fontSize: '10px', marginTop: '4px' }}
                onClick={() => downloadInvoice(o._id)}
              >
                <Download size={13} /> Invoice PDF
              </button>
            </div>
          </article>
        ))
      ) : (
        !error && <div className="empty-state">You haven't placed any orders yet.</div>
      )}
    </main>
  )
}