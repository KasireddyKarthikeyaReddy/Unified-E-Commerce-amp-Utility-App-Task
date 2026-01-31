/**
 * Reusable Modal component.
 * @param {string} title - Modal title
 * @param {React.ReactNode} content - Modal body content
 * @param {function} onClose - Called when modal should close (backdrop click or close button)
 */
import { useEffect } from 'react'
import Button from './Button'
import './Modal.css'

export default function Modal({ title, content, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">{title}</h2>
          <Button label="Close" variant="secondary" onClick={onClose} />
        </div>
        <div className="modal-content">{content}</div>
      </div>
    </div>
  )
}
