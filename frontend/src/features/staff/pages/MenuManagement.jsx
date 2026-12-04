import { useState } from 'react'
import { Button, Icon, Modal, StatusBadge } from '../../../components/ui/index'
import { peso } from '../../../data/seed'

const MAX_RAW_FILE_BYTES = 5 * 1024 * 1024
const MAX_IMAGE_DIM = 400
const MAX_DATA_URL_CHARS = 120000

export function MenuManagement({ products, categories, onSaveProduct, onArchiveProduct, onCreateCategory }) {
  const [tab, setTab] = useState('Products')
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [categoryID, setCategoryID] = useState(categories[0]?.categoryID || 1)
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [imageURL, setImageURL] = useState('')
  const [imageError, setImageError] = useState('')
  const [newCategory, setNewCategory] = useState('')

  const openAdd = () => {
    setEditing({})
    setName('')
    setCategoryID(categories[0]?.categoryID || 1)
    setDescription('')
    setPrice('')
    setImageURL('')
    setImageError('')
  }

  const openEdit = (p) => {
    setEditing(p)
    setName(p.name)
    setCategoryID(p.categoryID)
    setDescription(p.description)
    setPrice(String(p.price))
    setImageURL(p.imageURL || '')
    setImageError('')
  }

  const handlePhotoFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageError('')

    if (file.size > MAX_RAW_FILE_BYTES) {
      setImageError('Image file must be under 5 MB.')
      e.target.value = ''
      return
    }

    const objectUrl = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(objectUrl)
      const scale = Math.min(1, MAX_IMAGE_DIM / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(img.width * scale))
      canvas.height = Math.max(1, Math.round(img.height * scale))
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

      const dataUrl = canvas.toDataURL('image/jpeg', 0.72)
      if (dataUrl.length > MAX_DATA_URL_CHARS) {
        setImageError('Image is still too large after compression. Please use a smaller image or URL.')
        return
      }
      setImageURL(dataUrl)
    }
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      setImageError('Could not read that image file.')
    }
    img.src = objectUrl
  }

  const handleSave = async () => {
    if (!name.trim()) return

    await onSaveProduct({
      ...editing,
      name: name.trim(),
      categoryID: Number(categoryID),
      description: description.trim(),
      price: Number(price || 0),
      imageURL: imageURL.trim(),
    })
    setEditing(null)
  }

  const handleCreateCategory = async () => {
    await onCreateCategory(newCategory.trim())
    setNewCategory('')
  }

  const handleCloseEditor = () => {
    setEditing(null)
  }

  return (
    <div className="staff-content">
      <div className="admin-actions">
        <div className="tabs">
          {['Products', 'Categories', 'Customization options'].map((t) => (
            <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <Button onClick={openAdd}>
          <Icon name="plus" /> Add product
        </Button>
      </div>

      {tab === 'Products' && (
        <section className="table-panel">
          <div className="panel-head">
            <div>
              <h2>Menu products</h2>
              <p>Manage product details, pricing, and photos.</p>
            </div>
          </div>
          <div className="product-admin-grid">
            {products.map((p) => (
              <article key={p.productID}>
                <div className="admin-product-placeholder">
                  <Icon name={p.categoryID === 3 ? 'box' : 'coffee'} />
                </div>
                <div>
                  <h3>{p.name}</h3>
                  <p>
                    {categories.find((c) => c.categoryID === p.categoryID)?.name}
                    {p.price > 0 ? ` · ${peso(p.price)}` : ''}
                  </p>
                  <StatusBadge>{p.isAvailable ? 'Available' : 'Unavailable'}</StatusBadge>
                </div>
                <div className="row-actions">
                  <button onClick={() => openEdit(p)}>Edit</button>
                  <button onClick={() => onArchiveProduct(p.productID)}>Archive</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === 'Categories' && (
        <section className="table-panel">
          <div className="panel-head">
            <div>
              <h2>Categories</h2>
              <p>Menu groupings displayed to customers.</p>
            </div>
          </div>
          <div className="status-counts">
            {categories.map((c) => (
              <div key={c.categoryID}>
                <b>{c.name}</b>
                <span className="muted">{products.filter((p) => p.categoryID === c.categoryID).length} products</span>
              </div>
            ))}
          </div>
          <div style={{ padding: 20, borderTop: '1px solid var(--border)', display: 'flex', gap: 10 }}>
            <input
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New category name"
            />
            <Button disabled={!newCategory.trim()} onClick={handleCreateCategory}>
              Add category
            </Button>
          </div>
        </section>
      )}

      {tab === 'Customization options' && (
        <section className="table-panel">
          <div className="panel-head">
            <div>
              <h2>Customization options</h2>
              <p>Add-ons available when customizing drinks and food.</p>
            </div>
          </div>
          <div className="status-counts">
            {[
              ['Espresso Shot', 30],
              ['Syrup (pump)', 10],
              ['Rice', 20],
              ['French Fries', 60],
              ['Waffle', 35],
              ['Hashbrown', 35],
              ['Sauce (pump)', 15],
            ].map(([optName, optPrice]) => (
              <div key={optName}>
                <b>{optName}</b>
                <span>+{peso(optPrice)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {editing && (
        <Modal
          title={editing.productID ? 'Edit product' : 'Add product'}
          onClose={handleCloseEditor}
        >
          <div className="two-col">
            <div>
              <label>Product name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" />
            </div>
            <div>
              <label>Category</label>
              <select value={categoryID} onChange={(e) => setCategoryID(Number(e.target.value))}>
                {categories.map((c) => (
                  <option key={c.categoryID} value={c.categoryID}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Product description"
          />
          <div className="two-col">
            <div>
              <label>Price</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" />
            </div>
            <div>
              <label>Product photo (max 5 MB, auto-resized)</label>
              <input type="file" accept="image/*" onChange={handlePhotoFile} />
            </div>
          </div>
          {imageError && <p style={{ color: '#b91c1c', fontSize: 13, marginTop: 4 }}>{imageError}</p>}
          <label>Or paste image path / URL</label>
          <input
            value={imageURL}
            onChange={(e) => {
              setImageError('')
              setImageURL(e.target.value)
            }}
            placeholder="/menu/americano.jpg or https://..."
          />
          <div className="modal-foot">
            <Button variant="outline" onClick={handleCloseEditor}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save product</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
