import { Link } from 'react-router-dom'
import './PostCard.css'

const EXCERPT_MAX_LENGTH = 120

/**
 * Recorta el texto de la publicación para mostrar un extracto legible.
 */
function getExcerpt(text = '') {
  const normalized = text.trim()
  if (normalized.length <= EXCERPT_MAX_LENGTH) {
    return normalized
  }
  return `${normalized.slice(0, EXCERPT_MAX_LENGTH).trimEnd()}...`
}

/**
 * Tarjeta reutilizable para mostrar el título, extracto y acciones de una publicación.
 */
function PostCard({ post, onDelete, isDeleting = false }) {
  return (
    <article className="post-card">
      <div className="post-card__body">
        <h2 className="post-card__title">{post.title}</h2>
        <p className="post-card__excerpt">{getExcerpt(post.body)}</p>
      </div>

      <div className="post-card__actions">
        <Link to={`/posts/${post.id}/edit`} className="post-card__edit-link">
          Editar
        </Link>
        {onDelete && (
          <button
            type="button"
            className="post-card__delete-btn"
            onClick={() => onDelete(post)}
            disabled={isDeleting}
          >
            {isDeleting ? 'Eliminando...' : 'Eliminar'}
          </button>
        )}
      </div>
    </article>
  )
}

export default PostCard
