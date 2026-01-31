import { useState, useEffect, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import Button from '../components/Button'
import productsData from '../data/products.json'
import './ProductsPage.css'

export default function ProductsPage() {
  const { products, setProductsFromData, addToCart } = useApp()
  const [search, setSearch] = useState('')

  // Load products from mock JSON on mount and when refresh is clicked
  const loadProducts = () => {
    setProductsFromData(productsData)
  }

  useEffect(() => {
    if (products.length === 0) loadProducts()
  }, [])

  // Filter by name (search bar on the left)
  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products
    const q = search.trim().toLowerCase()
    return products.filter((p) => p.name.toLowerCase().includes(q))
  }, [products, search])

  return (
    <div className="products-page">
      <header className="products-page__header">
        <div className="products-page__search-wrap">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="products-page__search"
            aria-label="Search products by name"
          />
          <Button label="Refresh" variant="secondary" onClick={loadProducts} />
        </div>
      </header>

      <main className="products-page__main">
        {filteredProducts.length === 0 ? (
          <p className="products-page__empty">No products match your search.</p>
        ) : (
          <div className="products-page__grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                mode="product"
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
