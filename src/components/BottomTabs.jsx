import { NavLink } from 'react-router-dom'
import './BottomTabs.css'

const tabs = [
  { to: '/', label: 'Products', end: true },
  { to: '/shopping-list', label: 'Shopping List', end: false },
  { to: '/addresses', label: 'Addresses', end: false },
]

export default function BottomTabs() {
  return (
    <nav className="bottom-tabs" role="navigation" aria-label="Main">
      {tabs.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `bottom-tabs__link ${isActive ? 'bottom-tabs__link--active' : ''}`}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
