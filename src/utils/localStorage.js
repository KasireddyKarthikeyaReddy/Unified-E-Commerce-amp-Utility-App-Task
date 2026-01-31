/**
 * localStorage helpers for cart, addresses, and shopping list persistence.
 * Wraps JSON parse/stringify and handles SSR-safe access.
 */

const CART_KEY = 'mini-ecommerce-cart'
const ADDRESSES_KEY = 'mini-ecommerce-addresses'
const SHOPPING_LIST_KEY = 'mini-ecommerce-shopping-list'

function safeGet(key, fallback = null) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function safeSet(key, value) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export function getCart() {
  return safeGet(CART_KEY, [])
}

export function setCart(items) {
  safeSet(CART_KEY, items)
}

export function getAddresses() {
  return safeGet(ADDRESSES_KEY, [])
}

export function setAddresses(addresses) {
  safeSet(ADDRESSES_KEY, addresses)
}

export function getShoppingList() {
  return safeGet(SHOPPING_LIST_KEY, [])
}

export function setShoppingList(items) {
  safeSet(SHOPPING_LIST_KEY, items)
}
