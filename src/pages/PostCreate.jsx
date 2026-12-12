import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createPost } from '../api/postsApi.js'
import ErrorMessage from '../components/ErrorMessage.jsx'
import PostForm from '../components/PostForm.jsx'
import './PostCreate.css'

const REDIRECT_DELAY_MS = 1200

/**
 * Página para crear una nueva publicación mediante el formulario reutilizable.
 */
function PostCreate() {
  const navigate = useNavigate()
  const redirectTimeoutRef = useRef(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current)
      }
    }
  }, [])

  async function handleCreatePost(formData) {
    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      const createdPost = await createPost({
        ...formData,
        userId: 1,
      })
      const message = 'Publicación creada correctamente.'
      setSuccessMessage(`${message} Redirigiendo a publicaciones...`)

      redirectTimeoutRef.current = setTimeout(() => {
        navigate('/posts', {
          state: {
            createdPost,
            feedbackMessage: message,
          },
        })
      }, REDIRECT_DELAY_MS)
    } catch (err) {
      setError(
        err.message ||
          'No se pudo crear la publicación. Intenta nuevamente.',
      )
      setIsSubmitting(false)
    }
  }

  return (
    <section className="post-create">
      <Link to="/posts" className="post-create__back">
        ← Volver a publicaciones
      </Link>

      <header className="post-create__header">
        <h1>Crear publicación</h1>
        <p className="post-create__subtitle">
          Completa los campos obligatorios para registrar una nueva publicación.
        </p>
      </header>

      {error && <ErrorMessage message={error} />}

      {successMessage && (
        <div className="post-create__success" role="status" aria-live="polite">
          {successMessage}
        </div>
      )}

      <PostForm
        onSubmit={handleCreatePost}
        submitLabel="Crear publicación"
        isSubmitting={isSubmitting}
      />
    </section>
  )
}

export default PostCreate
