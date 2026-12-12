import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getUserById, getUserPosts } from '../api/usersApi.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import LoadingIndicator from '../components/LoadingIndicator.jsx'
import PostCard from '../components/PostCard.jsx'
import useDeletePost from '../hooks/useDeletePost.js'
import './UserDetail.css'

/**
 * Renderiza una tarjeta de información con pares etiqueta/valor.
 */
function InfoCard({ title, fields }) {
  return (
    <article className="user-detail__card">
      <h2 className="user-detail__card-title">{title}</h2>
      <dl className="user-detail__fields">
        {fields.map(({ label, value }) => (
          <div key={label} className="user-detail__field">
            <dt className="user-detail__label">{label}</dt>
            <dd className="user-detail__value">{value || 'No disponible'}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

/**
 * Página de detalle de un usuario y sus publicaciones asociadas.
 */
function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [postsError, setPostsError] = useState('')
  const { deletingId, deleteError, deleteSuccess, handleDeletePost } =
    useDeletePost(setPosts)

  useEffect(() => {
    let isActive = true

    async function fetchUserDetail() {
      setLoading(true)
      setUser(null)
      setPosts([])
      setError('')
      setPostsError('')

      try {
        const [userResult, postsResult] = await Promise.allSettled([
          getUserById(id),
          getUserPosts(id),
        ])

        if (!isActive) return

        if (userResult.status === 'rejected') {
          setUser(null)
          setError(
            userResult.reason?.message ||
              'No se pudo cargar la información del usuario.',
          )
          return
        }

        setUser(userResult.value ?? null)
        setError('')

        if (postsResult.status === 'rejected') {
          setPosts([])
          setPostsError(
            postsResult.reason?.message ||
              'No se pudieron cargar las publicaciones del usuario.',
          )
        } else {
          setPosts(Array.isArray(postsResult.value) ? postsResult.value : [])
          setPostsError('')
        }
      } catch (err) {
        if (isActive) {
          setError(
            err.message || 'No se pudo cargar el detalle del usuario.',
          )
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    fetchUserDetail()

    return () => {
      isActive = false
    }
  }, [id])

  const contactFields = user
    ? [
        { label: 'Correo', value: user.email },
        { label: 'Teléfono', value: user.phone },
        { label: 'Sitio web', value: user.website },
      ]
    : []

  const addressFields = user
    ? [
        { label: 'Calle', value: user.address?.street },
        { label: 'Complemento', value: user.address?.suite },
        { label: 'Ciudad', value: user.address?.city },
        { label: 'Código postal', value: user.address?.zipcode },
      ]
    : []

  const companyFields = user
    ? [
        { label: 'Nombre', value: user.company?.name },
        { label: 'Lema', value: user.company?.catchPhrase },
        { label: 'Área', value: user.company?.bs },
      ]
    : []

  return (
    <section className="user-detail">
      <Link to="/users" className="user-detail__back">
        ← Volver a usuarios
      </Link>

      {loading && <LoadingIndicator message="Cargando detalle del usuario..." />}

      {!loading && error && <ErrorMessage message={error} />}

      {!loading && !error && !user && (
        <EmptyState message="No hay información disponible para este usuario." />
      )}

      {!loading && !error && user && (
        <>
          <header className="user-detail__header">
            <span className="user-detail__username">@{user.username}</span>
            <h1>{user.name}</h1>
          </header>

          <div className="user-detail__info-grid">
            <InfoCard title="Contacto" fields={contactFields} />
            <InfoCard title="Dirección" fields={addressFields} />
            <InfoCard title="Empresa" fields={companyFields} />
          </div>

          <section
            className="user-detail__posts-section"
            aria-labelledby="user-posts-heading"
          >
            <h2 id="user-posts-heading" className="user-detail__section-title">
              Publicaciones del usuario
            </h2>

            {postsError && <ErrorMessage message={postsError} />}

            {!postsError && deleteError && (
              <ErrorMessage message={deleteError} />
            )}

            {!postsError && deleteSuccess && (
              <div
                className="user-detail__success"
                role="status"
                aria-live="polite"
              >
                {deleteSuccess}
              </div>
            )}

            {!postsError && posts.length === 0 && (
              <EmptyState message="Este usuario no tiene publicaciones disponibles." />
            )}

            {!postsError && posts.length > 0 && (
              <div className="user-detail__posts-grid">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onDelete={handleDeletePost}
                    isDeleting={deletingId === post.id}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </section>
  )
}

export default UserDetail
