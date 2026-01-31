/**
 * Reusable ProductCard used on Products page and Cart page.
 * Shows image, name, price; optionally quantity controls and "Add to Cart" or remove.
 */
import Button from './Button'
import './ProductCard.css'

export default function ProductCard({
  product,
  onAddToCart,
  onRemove,
  onQuantityChange,
  showQuantity = false,
  quantity,
  mode = 'product', // 'product' | 'cart'
}) {
  const { id, name, price, image } = product
  const qty = quantity ?? product.quantity ?? 1

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img src={image} alt={name} className="product-card__image" />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__price">${Number(price).toFixed(2)}</p>

        {mode === 'cart' && showQuantity && onQuantityChange && (
          <div className="product-card__quantity">
            <button
              type="button"
              className="product-card__qty-btn"
              onClick={() => onQuantityChange(id, Math.max(1, qty - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="product-card__qty-value">{qty}</span>
            <button
              type="button"
              className="product-card__qty-btn"
              onClick={() => onQuantityChange(id, qty + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        )}

        {mode === 'product' && onAddToCart && (
          <Button label="Add to Cart" variant="primary" onClick={() => onAddToCart(product)} />
        )}
        {mode === 'cart' && onRemove && (
          <Button label="Remove" variant="danger" onClick={() => onRemove(id)} />
        )}
      </div>
    </article>
  )
}
