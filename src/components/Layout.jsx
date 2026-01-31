import { Outlet } from 'react-router-dom'
import CartIcon from './CartIcon'
import BottomTabs from './BottomTabs'
import './Layout.css'

/**
 * Layout: top bar (cart icon top-right), main content, bottom tab bar always visible.
 */
export default function Layout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <span className="layout__logo">Mini Shop</span>
        <CartIcon />
      </header>
      <main className="layout__main">
        <Outlet />
      </main>
      <BottomTabs />
    </div>
  )
}
