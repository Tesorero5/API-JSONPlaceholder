import './StatusMessage.css'

/**
 * Muestra un mensaje explícito cuando no existen datos disponibles.
 */
function EmptyState({ message = 'No hay datos disponibles.' }) {
  return (
    <div className="status-message status-message--empty" role="status">
      <p className="status-message__text">{message}</p>
    </div>
  )
}

export default EmptyState
