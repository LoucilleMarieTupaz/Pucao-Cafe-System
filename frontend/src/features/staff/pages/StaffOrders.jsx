import { useState } from 'react'
import { Icon } from '../../../components/ui/index'
import { OrderDetailModal } from '../components/OrderDetailModal'
import { OrderTable } from '../components/OrderTable'

export function StaffOrders({ orders, onUpdateStatus, onVerifyPayment }) {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All fulfillment types')
  const [search, setSearch] = useState('')

  const filtered = orders.filter(
    (o) =>
      (filter === 'All' || o.status === filter) &&
      (typeFilter === 'All fulfillment types' || o.fulfillmentType === typeFilter) &&
      (o.orderCode?.toLowerCase().includes(search.toLowerCase()) || o.customerName?.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="staff-content">
      <div className="filter-bar">
        <div className="search">
          <Icon name="search" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order or customer" />
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Preparing</option>
          <option>Ready for Pickup</option>
          <option>Out for Delivery</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option>All fulfillment types</option>
          <option>Pickup</option>
          <option>Delivery</option>
        </select>
      </div>

      <section className="table-panel">
        <div className="panel-head">
          <div>
            <h2>All orders</h2>
            <p>{filtered.length} orders</p>
          </div>
        </div>
        <OrderTable orders={filtered} onSelect={setSelected} />
      </section>

      <OrderDetailModal
        order={selected}
        onClose={() => setSelected(null)}
        onUpdateStatus={onUpdateStatus}
        onVerifyPayment={onVerifyPayment}
        onOrderUpdated={setSelected}
      />
    </div>
  )
}
