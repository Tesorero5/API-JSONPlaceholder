import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getPosts } from '../api/postsApi.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import LoadingIndicator from '../components/LoadingIndicator.jsx'
import PostCard from '../components/PostCard.jsx'
import useDeletePost from '../hooks/useDeletePost.js'
import './Posts.css'

/**
 * Página de listado de publicaciones obtenidas desde la API.
 */
function Posts() {
  const location = useLocation()
  const navigate = useNavigate()
  const pendingCreatedPostRef = useRef(location.state?.createdPost ?? null)
  const [createdSuccess] = useState(
    () => location.state?.feedbackMessage ?? '',
  )
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { deletingId, deleteError, deleteSuccess, handleDeletePost } =
    useDeletePost(setPosts)

  useEffect(() => {
    if (location.state?.feedbackMessage || location.state?.createdPost) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.pathname, location.state, navigate])

  useEffect(() => {
    let isActive = true

    async function fetchPosts() {
      try {
        const data = await getPosts()
        if (isActive) {
          const fetchedPosts = Array.isArray(data) ? data : []
          const createdPost = pendingCreatedPostRef.current
          const nextPosts =
            createdPost &&
            !fetchedPosts.some((item) => item.id === createdPost.id)
              ? [createdPost, ...fetchedPosts]
              : fetchedPosts

          setPosts(nextPosts)
          setError('')
        }
      } catch (err) {
        if (isActive) {
          setError(
            err.message ||
              'No se pudieron cargar las publicaciones. Intenta nuevamente.',
          )
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    fetchPosts()

    return () => {
      isActive = false
    }
  }, [])

  const successMessage = deleteError ? '' : deleteSuccess || createdSuccess

  return (
    <section className="posts-page">
      <header className="posts-page__header">
        <div className="posts-page__heading">
          <h1>Publicaciones</h1>
          <p className="posts-page__subtitle">
            Listado general de publicaciones disponibles en JSONPlaceholder.
          </p>
        </div>

        <Link to="/posts/new" className="posts-page__create-link">
          Nueva publicación
        </Link>
      </header>

      {!error && successMessage && (
        <div className="posts-page__success" role="status" aria-live="polite">
          {successMessage}
        </div>
      )}

      {loading && <LoadingIndicator message="Cargando publicaciones..." />}

      {!loading && error && <ErrorMessage message={error} />}

      {!loading && !error && deleteError && (
        <ErrorMessage message={deleteError} />
      )}

      {!loading && !error && posts.length === 0 && (
        <EmptyState message="No hay publicaciones disponibles." />
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="posts-page__grid">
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
  )
}

export default Posts
