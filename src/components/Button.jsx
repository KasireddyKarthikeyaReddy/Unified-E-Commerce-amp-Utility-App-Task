/**
 * Reusable Button component.
 * @param {string} label - Button text
 * @param {function} onClick - Click handler
 * @param {'primary'|'secondary'|'danger'} variant - Visual style
 */
import './Button.css'

export default function Button({ label, onClick, variant = 'primary', disabled, type = 'button', className = '' }) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}
