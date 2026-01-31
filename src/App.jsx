import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import ProductsPage from './pages/ProductsPage'
import CartPage from './pages/CartPage'
import AddressPage from './pages/AddressPage'
import ShoppingListPage from './pages/ShoppingListPage'
import './App.css'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ProductsPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="addresses" element={<AddressPage />} />
            <Route path="shopping-list" element={<ShoppingListPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
