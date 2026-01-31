import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './CartIcon.css'

export default function CartIcon() {
  const { cartCount } = useApp()

  return (
    <Link to="/cart" className="cart-icon" aria-label={`Cart, ${cartCount} items`}>
      <svg className="cart-icon__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      {cartCount > 0 && <span className="cart-icon__badge">{cartCount}</span>}
    </Link>
  )
}
