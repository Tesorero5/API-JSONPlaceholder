import './StatusMessage.css'

/**
 * Muestra un mensaje de error claro cuando falla una operación.
 */
function ErrorMessage({ message = 'Ocurrió un error al cargar los datos.' }) {
  return (
    <div className="status-message status-message--error" role="alert">
      <p className="status-message__text">{message}</p>
    </div>
  )
}

export default ErrorMessage
