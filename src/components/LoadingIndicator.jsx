import './StatusMessage.css'

/**
 * Muestra un indicador visual de carga con mensaje personalizable.
 */
function LoadingIndicator({ message = 'Cargando...' }) {
  return (
    <div
      className="status-message status-message--loading"
      role="status"
      aria-live="polite"
    >
      <span className="status-message__spinner" aria-hidden="true" />
      <p className="status-message__text">{message}</p>
    </div>
  )
}

export default LoadingIndicator
