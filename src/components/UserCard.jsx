import { Link } from 'react-router-dom'
import './UserCard.css'

/**
 * Tarjeta reutilizable para mostrar el resumen de un usuario y el enlace a su detalle.
 */
function UserCard({ user }) {
  return (
    <article className="user-card">
      <div className="user-card__header">
        <span className="user-card__username">@{user.username}</span>
        <h2 className="user-card__name">{user.name}</h2>
        <p className="user-card__email">{user.email}</p>
      </div>

      <Link to={`/users/${user.id}`} className="user-card__link">
        Ver detalle
      </Link>
    </article>
  )
}

export default UserCard
