import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getCart, setCart as persistCart } from '../utils/localStorage'

// Cart item: { id, name, price, image, quantity }
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [products, setProducts] = useState([])
  const [cart, setCartState] = useState([])

  // Hydrate cart from localStorage on mount
  useEffect(() => {
    setCartState(getCart())
  }, [])

  // Persist cart whenever it changes
  useEffect(() => {
    if (cart.length >= 0) {
      persistCart(cart)
    }
  }, [cart])

  const setProductsFromData = useCallback((data) => {
    setProducts(Array.isArray(data) ? data : [])
  }, [])

  const addToCart = useCallback((product, quantity = 1) => {
    setCartState((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { ...product, quantity }]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCartState((prev) => prev.filter((item) => item.id !== productId))
  }, [])

  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCartState((prev) => prev.filter((item) => item.id !== productId))
      return
    }
    setCartState((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setCartState([])
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)

  const value = {
    products,
    setProductsFromData,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartCount,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
