import { useState, useEffect } from 'react'
import { getShoppingList, setShoppingList } from '../utils/localStorage'
import Button from '../components/Button'
import './ShoppingListPage.css'

export default function ShoppingListPage() {
  const [items, setItems] = useState([])
  const [inputValue, setInputValue] = useState('')

  // Hydrate from localStorage
  useEffect(() => {
    setItems(getShoppingList())
  }, [])

  // Persist whenever items change
  useEffect(() => {
    setShoppingList(items)
  }, [items])

  const addItem = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    setItems((prev) => [...prev, trimmed])
    setInputValue('')
  }

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addItem()
  }

  return (
    <div className="shopping-list-page">
      <h1 className="shopping-list-page__title">Shopping List</h1>

      <div className="shopping-list-page__input-wrap">
        <input
          type="text"
          placeholder="Add an item..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="shopping-list-page__input"
          aria-label="New shopping list item"
        />
        <Button label="Add" variant="primary" onClick={addItem} />
      </div>

      <ul className="shopping-list-page__list">
        {items.length === 0 ? (
          <p className="shopping-list-page__empty">No items yet. Add some above.</p>
        ) : (
          items.map((item, index) => (
            <li key={`${item}-${index}`} className="shopping-list-item">
              <span className="shopping-list-item__text">{item}</span>
              <Button
                label="Remove"
                variant="danger"
                onClick={() => removeItem(index)}
              />
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
