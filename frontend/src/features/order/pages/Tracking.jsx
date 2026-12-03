import { Button, Icon, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function Tracking({ order, go }) {
  if (!order) {
    return (
      <div className="customer-page content-page narrow-page">
        <button className="back-link" onClick={() => go('orders')}>
          ‹ Back to my orders
        </button>
        <div className="empty">
          <span className="round-icon">
            <Icon name="box" />
          </span>
          <h2>No order to track</h2>
          <p>Your active order will appear here after checkout.</p>
          <Button onClick={() => go('menu')}>Browse Menu</Button>
        </div>
      </div>
    )
  }

  const steps =
    order.fulfillmentType === 'Delivery'
      ? ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Completed']
      : ['Pending', 'Confirmed', 'Preparing', 'Ready for Pickup', 'Completed']
  const currentIdx = steps.indexOf(order.status)

  return (
    <div className="customer-page content-page narrow-page">
      <button className="back-link" onClick={() => go('orders')}>
        ‹ Back to my orders
      </button>
      <div className="tracking-head">
        <div>
          <span className="eyebrow">ORDER TRACKING</span>
          <h1>Order {order.orderCode}</h1>
          <p>
            {order.fulfillmentType} · {order.fulfillmentType === 'Pickup' ? `${order.pickupDate} · ${order.pickupSlot}` : order.deliveryAddress}
          </p>
        </div>
        <StatusBadge>{order.status}</StatusBadge>
      </div>

      <div className="tracking-layout">
        <section className="panel timeline-panel">
          <h2>Order progress</h2>
          {order.status === 'Cancelled' ? (
            <div className="form-error-banner">
              <b>This order was cancelled</b>
              <span>{order.cancellationReason ? `Reason: ${order.cancellationReason}` : 'Contact the café if you have questions.'}</span>
            </div>
          ) : (
            <div className="timeline">
              {steps.map((s, idx) => {
                const done = currentIdx >= idx
                return (
                  <div className={done ? 'done' : ''} key={s}>
                    <span>{done ? <Icon name="check" size={16} /> : idx + 1}</span>
                    <div>
                      <h3>{s}</h3>
                      <p>{done ? 'Completed' : 'Upcoming'}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <aside className="summary-card">
          <h2>Order details</h2>
          {(order.items || []).map((i, idx) => (
            <div key={idx}>
              <span>
                {i.quantity}× {i.productName || i.name}
              </span>
              <b>{peso((Number(i.unitPrice || i.price) + Number(i.optionTotal || 0)) * i.quantity)}</b>
            </div>
          ))}
          <hr />
          <div className="total">
            <span>Total</span>
            <b>{peso(order.total)}</b>
          </div>
        </aside>
      </div>
    </div>
  )
}
