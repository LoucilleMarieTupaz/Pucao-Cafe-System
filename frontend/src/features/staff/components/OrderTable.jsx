import { Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function OrderTable({ orders, onSelect }) {
  return orders.length ? (
    <div className="data-table">
      <div className="table-row table-head">
        <span>Order</span>
        <span>Customer</span>
        <span>Type &amp; schedule</span>
        <span>Amount</span>
        <span>Status</span>
        <span />
      </div>
      {orders.map((o) => (
        <div className="table-row" key={o.orderID || o.orderCode}>
          <span data-label="Order">
            <b>{o.orderCode}</b>
            <small>Payment: {o.paymentStatus || 'Pending'}</small>
          </span>
          <span data-label="Customer">{o.customerName}</span>
          <span data-label="Type">
            <b>{o.fulfillmentType}</b>
            <small>{o.fulfillmentType === 'Pickup' ? `${o.pickupDate} · ${o.pickupSlot}` : o.deliveryZone || o.deliveryAddress}</small>
          </span>
          <span data-label="Amount">
            <b>{peso(o.total)}</b>
          </span>
          <span data-label="Status">
            <StatusBadge>{o.status}</StatusBadge>
          </span>
          <span>
            <button className="icon-btn" onClick={() => onSelect?.(o)}>
              <Icon name="chevron" />
            </button>
          </span>
        </div>
      ))}
    </div>
  ) : (
    <div className="table-empty">
      <Icon name="box" />
      <h3>No orders yet</h3>
      <p>New orders will appear here.</p>
    </div>
  )
}
