import { useMemo, useState } from 'react'
import { Button, Icon } from '../../../components/ui/index'
import { peso } from '../../../data/seed'
import { TimeSlots } from '../components/TimeSlots'

function getUpcomingPickupDates(days = 7) {
  const list = []
  const now = new Date()
  for (let i = 0; i < days; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    const dow = d.getDay() // 0 = Sun, 1 = Mon, 2 = Tue
    const isClosed = dow === 1 || dow === 2
    const label = d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    list.push({
      value: label,
      label: isClosed ? `${label} — Closed` : label,
      disabled: isClosed,
    })
  }
  return list
}

export function Checkout({ cart, go, zones, user, onPlaceOrder }) {
  const activeZones = zones.filter((z) => z.isActive !== false)
  const pickupDates = useMemo(() => getUpcomingPickupDates(7), [])
  const firstOpenDate = pickupDates.find((d) => !d.disabled)?.value || pickupDates[0]?.value || ''
  const [type, setType] = useState('Pickup')
  const [zone, setZone] = useState(activeZones[0]?.name || 'Cebu City Center')
  const [slot, setSlot] = useState('2:00 PM')
  const [pickupDate, setPickupDate] = useState(firstOpenDate)
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [phone, setPhone] = useState(user?.contactNumber || '')
  const [email, setEmail] = useState(user?.email || '')
  const [recipientName, setRecipientName] = useState(user?.fullName || '')
  const [recipientPhone, setRecipientPhone] = useState(user?.contactNumber || '')
  const [address, setAddress] = useState(user?.savedAddress || '')
  const [landmark, setLandmark] = useState('')
  const [instructions, setInstructions] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const selectedZone = activeZones.find((z) => z.name === zone) || activeZones[0]
  const subtotal = cart.reduce((a, i) => a + (i.price + i.optionTotal) * i.quantity, 0)
  const fee = type === 'Delivery' ? Number(selectedZone?.fee || 50) : 0
  const blocked = type === 'Delivery' && !address.toLowerCase().includes('cebu city')
  const missingContact = !fullName.trim() || !phone.trim() || !email.trim()

  const handleConfirm = async () => {
    setSubmitting(true)
    try {
      await onPlaceOrder({
        customerName: fullName.trim(),
        customerPhone: phone.trim(),
        customerEmail: email.trim(),
        fulfillmentType: type,
        pickupDate: type === 'Pickup' ? pickupDate : null,
        pickupSlot: type === 'Pickup' ? slot : null,
        deliveryAddress: type === 'Delivery' ? address.trim() : null,
        deliveryLandmark: type === 'Delivery' ? landmark.trim() : null,
        deliveryZone: type === 'Delivery' ? zone : null,
        deliveryInstructions: type === 'Delivery' ? instructions.trim() : null,
        deliveryFee: fee,
        subtotal,
        total: subtotal + fee,
        estimate: selectedZone?.estimatedTime || '30–45 minutes',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="customer-page content-page">
      <div className="page-title-row">
        <div>
          <button className="back-link" onClick={() => go('cart')}>
            ‹ Back to cart
          </button>
          <h1>Checkout</h1>
          <p>Confirm your contact and fulfillment details.</p>
        </div>
      </div>

      <div className="checkout-layout">
        <div>
          <section className="panel form-panel">
            <span className="step-no">1</span>
            <div className="panel-title">
              <h2>Contact details</h2>
              <p>We’ll use these for order updates.</p>
            </div>
            <div className="two-col">
              <div>
                <label>Full name</label>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" />
              </div>
              <div>
                <label>Contact number</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09XX XXX XXXX" />
              </div>
            </div>
            <label>Email address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" />
          </section>

          <section className="panel form-panel">
            <span className="step-no">2</span>
            <div className="panel-title">
              <h2>Fulfillment</h2>
              <p>Choose exactly one option.</p>
            </div>
            <div className="type-picker">
              <button type="button" className={type === 'Pickup' ? 'active' : ''} onClick={() => setType('Pickup')}>
                <Icon name="coffee" />
                <span>
                  <b>Pickup</b>
                  <small>Collect at the café</small>
                </span>
                <i />
              </button>
              <button type="button" className={type === 'Delivery' ? 'active' : ''} onClick={() => setType('Delivery')}>
                <Icon name="box" />
                <span>
                  <b>Delivery</b>
                  <small>Sent to your address</small>
                </span>
                <i />
              </button>
            </div>

            {type === 'Delivery' && (
              <div className="delivery-form">
                <p className="info-note">
                  <Icon name="box" /> Delivery is available only within Cebu City.
                </p>
                <div className="two-col">
                  <div>
                    <label>Recipient name</label>
                    <input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Enter recipient name" />
                  </div>
                  <div>
                    <label>Contact number</label>
                    <input value={recipientPhone} onChange={(e) => setRecipientPhone(e.target.value)} placeholder="09XX XXX XXXX" />
                  </div>
                </div>
                <label>Delivery address</label>
                <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter a complete Cebu City address" />
                <div className="two-col">
                  <div>
                    <label>Landmark</label>
                    <input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="Nearby landmark" />
                  </div>
                  <div>
                    <label>Delivery zone</label>
                    <select value={zone} onChange={(e) => setZone(e.target.value)}>
                      {activeZones.map((z) => (
                        <option key={z.zoneID || z.name} value={z.name}>
                          {z.name} ({peso(z.fee)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {blocked && (
                  <p className="error-note">
                    This address appears to be outside Cebu City. Enter a Cebu City address or choose pickup to continue.
                  </p>
                )}
                <label>Delivery instructions</label>
                <input value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Gate, floor, or rider notes" />
              </div>
            )}
          </section>

          {type === 'Pickup' && (
            <section className="panel form-panel">
              <span className="step-no">3</span>
              <div className="panel-title">
                <h2>Pickup schedule</h2>
                <p>Open Wednesday to Sunday, 2:00 PM to 12:00 AM. Closed Monday and Tuesday.</p>
              </div>
              <label>Pickup date</label>
              <select value={pickupDate} onChange={(e) => setPickupDate(e.target.value)}>
                {pickupDates.map((d) => (
                  <option key={d.value} value={d.value} disabled={d.disabled}>
                    {d.label}
                  </option>
                ))}
              </select>
              <label>Pickup time</label>
              <TimeSlots value={slot} onChange={setSlot} />
            </section>
          )}
        </div>

        <aside className="summary-card sticky">
          <h2>Order summary</h2>
          {cart.map((i, x) => (
            <div className="summary-item" key={x}>
              <span>
                <b>{i.quantity}×</b> {i.name}
                <small>{i.options.join(', ')}</small>
              </span>
              <b>{peso((i.price + i.optionTotal) * i.quantity)}</b>
            </div>
          ))}
          <hr />
          <div>
            <span>Order type</span>
            <b>{type}</b>
          </div>
          {type === 'Pickup' ? (
            <div>
              <span>Pickup schedule</span>
              <b>
                {pickupDate} · {slot}
              </b>
            </div>
          ) : (
            <>
              <div>
                <span>Delivery zone</span>
                <b>{zone}</b>
              </div>
              <div>
                <span>Delivery fee</span>
                <b>{peso(fee)}</b>
              </div>
              <div>
                <span>Estimated delivery time</span>
                <b>{selectedZone?.estimatedTime || '30–45 minutes'}</b>
              </div>
            </>
          )}
          <div>
            <span>Café hours</span>
            <b>Wed–Sun · 2 PM–12 AM</b>
          </div>
          <div>
            <span>Subtotal</span>
            <b>{peso(subtotal)}</b>
          </div>
          <hr />
          <div className="total">
            <span>Total</span>
            <b>{peso(subtotal + fee)}</b>
          </div>
          <Button disabled={blocked || !cart.length || missingContact || submitting} className="w-full" onClick={handleConfirm}>
            {submitting ? 'Placing order…' : 'Confirm order'}
          </Button>
          <p>Order placed notifications are sent by email.</p>
        </aside>
      </div>
    </div>
  )
}
