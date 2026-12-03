import { useState } from 'react'
import { Button, Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function MyOrders({ orders, go, onTrack, onRetryPayment, onCancelOrder }) {
  const [tab, setTab] = useState('current')
  const filtered = orders.filter((o) =>
    tab === 'current' ? !['Completed', 'Cancelled'].includes(o.status) : ['Completed', 'Cancelled'].includes(o.status)
  )

  return (
    <div className="customer-page content-page">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">ORDER HISTORY</span>
          <h1>My orders</h1>
          <p>Track current orders or revisit past favorites.</p>
        </div>
      </div>
      <div className="orders-tabs">
        <button className={tab === 'current' ? 'active' : ''} onClick={() => setTab('current')}>
          Current
        </button>
        <button className={tab === 'past' ? 'active' : ''} onClick={() => setTab('past')}>
          Past orders
        </button>
      </div>

      {!filtered.length ? (
        <div className="empty">
          <span className="round-icon">
            <Icon name="box" />
          </span>
          <h2>No {tab === 'current' ? 'active' : 'past'} orders yet</h2>
          <p>When you place an order, its status and payment details will appear here.</p>
          <Button onClick={() => go('menu')}>Browse Menu</Button>
        </div>
      ) : (
        <div className="customer-orders">
          {filtered.map((o) => (
            <article className="order-card" key={o.orderID || o.orderCode}>
              <div className="order-card-head">
                <div>
                  <span>ORDER NUMBER</span>
                  <h3>{o.orderCode}</h3>
                </div>
                <StatusBadge>{o.status}</StatusBadge>
              </div>
              <div className="order-meta">
                <span>
                  <small>FULFILLMENT</small>
                  <b>{o.fulfillmentType}</b>
                </span>
                <span>
                  <small>{o.fulfillmentType === 'Pickup' ? 'SCHEDULE' : 'DELIVERY DETAILS'}</small>
                  {o.fulfillmentType === 'Pickup' ? (
                    <span>{o.pickupDate} · {o.pickupSlot}</span>
                  ) : (
                    <span className="order-delivery-details">
                      <span>{o.deliveryAddress || '—'}</span>
                      {o.deliveryLandmark && <small>Landmark: {o.deliveryLandmark}</small>}
                      {o.deliveryInstructions && <small>Instructions: {o.deliveryInstructions}</small>}
                    </span>
                  )}
                </span>
                <span>
                  <small>PAYMENT</small>
                  <StatusBadge>{o.paymentStatus || 'Pending'}</StatusBadge>
                </span>
                <span>
                  <small>TOTAL</small>
                  <b>{peso(o.total)}</b>
                </span>
              </div>
              <div className="order-actions">
                <Button variant="outline" onClick={() => onTrack(o)}>
                  Track order
                </Button>
                {(o.paymentStatus === 'Failed' || (o.paymentStatus === 'Pending' && !o.paymentID)) && o.status !== 'Cancelled' && (
                  <Button onClick={() => onRetryPayment(o)}>
                    {o.paymentStatus === 'Failed' ? 'Retry Payment' : 'Submit Payment'}
                  </Button>
                )}
                {o.status === 'Pending' && (
                  <button className="danger-link" onClick={() => onCancelOrder(o)}>
                    Cancel order
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
