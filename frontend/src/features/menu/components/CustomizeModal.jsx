import { useState } from 'react'
import { Button, Icon, Modal } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

export function CustomizeModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1)
  const [opts, setOpts] = useState([])
  const [notes, setNotes] = useState('')
  const isDrink = product.categoryID === 1 || product.categoryID === 2 || product.categoryID === 3
  const isFood = product.categoryID === 4
  const options = isDrink
    ? [
        { name: 'Espresso Shot', price: 30 },
        { name: 'Syrup (pump)', price: 10 },
      ]
    : isFood
      ? [
          { name: 'Rice', price: 20 },
          { name: 'French Fries', price: 60 },
          { name: 'Waffle', price: 35 },
          { name: 'Hashbrown', price: 35 },
          { name: 'Sauce (pump)', price: 15 },
        ]
      : []

  const basePrice = Number(product.price)
  const optionTotal = options.filter((o) => opts.includes(o.name)).reduce((a, o) => a + o.price, 0)

  return (
    <Modal title="Customize your order" onClose={onClose}>
      <div className="customize-product">
        {product.imageURL ? (
          <img src={product.imageURL} alt={product.name} />
        ) : (
          <div className="product-placeholder">
            <Icon name={isFood ? 'box' : 'coffee'} size={28} />
          </div>
        )}
        <div>
          <span className="eyebrow">CUSTOMIZE</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <b>{peso(basePrice)}</b>
        </div>
      </div>

      {options.length > 0 && (
        <>
          <h4 className="field-title">
            Add something extra <span>Optional</span>
          </h4>
          <div className="option-list">
            {options.map((o) => (
              <label key={o.name}>
                <input
                  type="checkbox"
                  checked={opts.includes(o.name)}
                  onChange={() => setOpts((x) => (x.includes(o.name) ? x.filter((i) => i !== o.name) : [...x, o.name]))}
                />
                <span>{o.name}</span>
                <b>+{peso(o.price)}</b>
              </label>
            ))}
          </div>
        </>
      )}

      <label>Special instructions</label>
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add preparation notes" />

      <div className="modal-foot">
        <div className="stepper">
          <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>
            <Icon name="minus" />
          </button>
          <b>{qty}</b>
          <button type="button" onClick={() => setQty(qty + 1)}>
            <Icon name="plus" />
          </button>
        </div>
        <Button
          onClick={() =>
            onAdd({
              ...product,
              price: basePrice,
              quantity: qty,
              notes,
              options: opts,
              optionTotal,
            })
          }
        >
          Add to cart · {peso((basePrice + optionTotal) * qty)}
        </Button>
      </div>
    </Modal>
  )
}
