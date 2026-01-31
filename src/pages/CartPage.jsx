import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import Button from '../components/Button'
import './CartPage.css'

export default function CartPage() {
  const navigate = useNavigate()
  const { cart, clearCart, removeFromCart, updateCartQuantity } = useApp()

  const handlePurchase = () => {
    clearCart()
    navigate('/addresses')
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1 className="cart-page__title">Cart</h1>
        <p className="cart-page__empty">Your cart is empty.</p>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1 className="cart-page__title">Cart</h1>

      <div className="cart-page__actions">
        <Button label="Clear Cart" variant="danger" onClick={clearCart} />
        <Button label="Purchase" variant="primary" onClick={handlePurchase} />
      </div>

      <div className="cart-page__grid">
        {cart.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            mode="cart"
            showQuantity
            quantity={item.quantity}
            onRemove={removeFromCart}
            onQuantityChange={updateCartQuantity}
          />
        ))}
      </div>
    </div>
  )
}
