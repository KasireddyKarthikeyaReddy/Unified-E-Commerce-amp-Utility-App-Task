import { useState, useEffect } from 'react'
import { getAddresses, setAddresses } from '../utils/localStorage'
import Button from '../components/Button'
import Modal from '../components/Modal'
import './AddressPage.css'

const emptyAddress = { id: '', name: '', address: '', city: '', zipCode: '' }

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export default function AddressPage() {
  const [addresses, setAddressesState] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyAddress)
  const [modalOpen, setModalOpen] = useState(false)

  // Hydrate from localStorage
  useEffect(() => {
    setAddressesState(getAddresses())
  }, [])

  // Persist whenever addresses change
  useEffect(() => {
    setAddresses(addresses)
  }, [addresses])

  const openAdd = () => {
    setForm(emptyAddress)
    setEditingId(null)
    setModalOpen(true)
  }

  const openEdit = (addr) => {
    setForm({ ...addr })
    setEditingId(addr.id)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setForm(emptyAddress)
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, address, city, zipCode } = form
    if (!name.trim() || !address.trim() || !city.trim() || !zipCode.trim()) return

    if (editingId) {
      setAddressesState((prev) =>
        prev.map((a) => (a.id === editingId ? { ...form, id: a.id } : a))
      )
    } else {
      setAddressesState((prev) => [...prev, { ...form, id: generateId() }])
    }
    closeModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Remove this address?')) {
      setAddressesState((prev) => prev.filter((a) => a.id !== id))
    }
  }

  return (
    <div className="address-page">
      <div className="address-page__header">
        <h1 className="address-page__title">Addresses</h1>
        <Button label="Add Address" variant="primary" onClick={openAdd} />
      </div>

      <ul className="address-page__list">
        {addresses.length === 0 ? (
          <p className="address-page__empty">No saved addresses. Add one above.</p>
        ) : (
          addresses.map((addr) => (
            <li key={addr.id} className="address-card">
              <div className="address-card__body">
                <strong>{addr.name}</strong>
                <p>{addr.address}</p>
                <p>{addr.city}, {addr.zipCode}</p>
              </div>
              <div className="address-card__actions">
                <Button label="Edit" variant="secondary" onClick={() => openEdit(addr)} />
                <Button label="Delete" variant="danger" onClick={() => handleDelete(addr.id)} />
              </div>
            </li>
          ))
        )}
      </ul>

      {modalOpen && (
        <Modal
          title={editingId ? 'Edit Address' : 'Add Address'}
          onClose={closeModal}
          content={
            <form onSubmit={handleSubmit} className="address-form">
              <label>
                Name
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                />
              </label>
              <label>
                Address
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  required
                />
              </label>
              <label>
                City
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                  required
                />
              </label>
              <label>
                Zip Code
                <input
                  type="text"
                  value={form.zipCode}
                  onChange={(e) => setForm((f) => ({ ...f, zipCode: e.target.value }))}
                  required
                />
              </label>
              <div className="address-form__actions">
                <Button type="button" label="Cancel" variant="secondary" onClick={closeModal} />
                <Button type="submit" label={editingId ? 'Save' : 'Add'} variant="primary" />
              </div>
            </form>
          }
        />
      )}
    </div>
  )
}
