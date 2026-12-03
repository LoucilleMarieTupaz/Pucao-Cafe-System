import { Button, Icon } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function CartPage({ cart, setCart, go }) {
  const subtotal = cart.reduce((a, i) => a + (i.price + i.optionTotal) * i.quantity, 0)
  return (
    <div className="customer-page content-page narrow-page">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">YOUR ORDER</span>
          <h1>Your cart</h1>
          <p>Review your items before checkout.</p>
        </div>
      </div>

      {!cart.length ? (
        <div className="empty">
          <span className="round-icon">
            <Icon name="cart" />
          </span>
          <h2>Your cart is empty</h2>
          <p>Add something delicious from the menu.</p>
          <Button onClick={() => go('menu')}>Browse menu</Button>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="panel">
            <div className="panel-head">
              <h2>
                {cart.length} {cart.length === 1 ? 'item' : 'items'}
              </h2>
              <button className="text-link" onClick={() => setCart([])}>
                Clear cart
              </button>
            </div>
            {cart.map((item, ix) => (
              <div className="cart-item" key={ix}>
                {item.imageURL ? (
                  <img src={item.imageURL} alt={item.name} />
                ) : (
                  <div className="admin-product-placeholder" style={{ width: 80, height: 80 }}>
                    <Icon name={item.categoryID === 3 ? 'box' : 'coffee'} size={24} />
                  </div>
                )}
                <div className="grow">
                  <h3>{item.name}</h3>
                  <p>
                    {item.options.join(', ') || 'Regular'}
                    {item.notes && ` · “${item.notes}”`}
                  </p>
                  <button className="remove" onClick={() => setCart(cart.filter((_, i) => i !== ix))}>
                    Remove
                  </button>
                </div>
                <div className="cart-right">
                  <b>{peso((item.price + item.optionTotal) * item.quantity)}</b>
                  <div className="stepper small">
                    <button onClick={() => setCart(cart.map((x, i) => (i === ix ? { ...x, quantity: Math.max(1, x.quantity - 1) } : x)))}>
                      −
                    </button>
                    <b>{item.quantity}</b>
                    <button onClick={() => setCart(cart.map((x, i) => (i === ix ? { ...x, quantity: x.quantity + 1 } : x)))}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <aside className="summary-card">
            <h2>Order summary</h2>
            <div>
              <span>Subtotal</span>
              <b>{peso(subtotal)}</b>
            </div>
            <div>
              <span>Delivery fee</span>
              <span>Calculated at checkout</span>
            </div>
            <hr />
            <div className="total">
              <span>Estimated total</span>
              <b>{peso(subtotal)}</b>
            </div>
            <Button className="w-full" onClick={() => go('checkout')}>
              Proceed to checkout <Icon name="arrow" />
            </Button>
            <p>Availability and pricing are re-checked at checkout.</p>
          </aside>
        </div>
      )}
    </div>
  )
}
