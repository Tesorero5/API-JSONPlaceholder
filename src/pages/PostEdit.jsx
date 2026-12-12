import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPostById, updatePost } from '../api/postsApi.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import LoadingIndicator from '../components/LoadingIndicator.jsx'
import PostForm from '../components/PostForm.jsx'
import './PostEdit.css'

/**
 * Página para cargar y editar una publicación existente por su identificador.
 */
function PostEdit() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [notFound, setNotFound] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    let isActive = true

    async function fetchPost() {
      setLoading(true)
      setPost(null)
      setLoadError('')
      setNotFound(false)
      setSubmitError('')
      setSuccessMessage('')

      try {
        const data = await getPostById(id)
        if (!isActive) return

        if (!data || !data.id) {
          setPost(null)
          setNotFound(true)
        } else {
          setPost(data)
          setNotFound(false)
        }
        setLoadError('')
      } catch (err) {
        if (!isActive) return

        if (err.cause?.response?.status === 404) {
          setPost(null)
          setNotFound(true)
          setLoadError('')
        } else {
          setLoadError(
            err.message ||
              'No se pudo cargar la publicación. Intenta nuevamente.',
          )
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    fetchPost()

    return () => {
      isActive = false
    }
  }, [id])

  async function handleUpdatePost(formData) {
    setIsSubmitting(true)
    setSubmitError('')
    setSuccessMessage('')

    try {
      const updatedPost = await updatePost(id, {
        ...formData,
        id: post.id,
        userId: post.userId,
      })
      setPost((prev) => ({
        ...prev,
        ...updatedPost,
        ...formData,
      }))
      setSuccessMessage('Publicación actualizada correctamente.')
    } catch (err) {
      setSubmitError(
        err.message ||
          'No se pudo actualizar la publicación. Intenta nuevamente.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="post-edit">
      <Link to="/posts" className="post-edit__back">
        ← Volver a publicaciones
      </Link>

      <header className="post-edit__header">
        <h1>Editar publicación</h1>
        <p className="post-edit__subtitle">
          Modifica los campos necesarios y guarda los cambios de la publicación.
        </p>
      </header>

      {loading && <LoadingIndicator message="Cargando publicación..." />}

      {!loading && loadError && <ErrorMessage message={loadError} />}

      {!loading && !loadError && notFound && (
        <EmptyState message="La publicación solicitada no existe." />
      )}

      {!loading && !loadError && !notFound && post && (
        <>
          {submitError && <ErrorMessage message={submitError} />}

          {successMessage && (
            <div
              className="post-edit__success"
              role="status"
              aria-live="polite"
            >
              {successMessage}
            </div>
          )}

          <PostForm
            key={post.id}
            initialValues={{ title: post.title, body: post.body }}
            onSubmit={handleUpdatePost}
            submitLabel="Guardar cambios"
            isSubmitting={isSubmitting}
          />
        </>
      )}
    </section>
  )
}

export default PostEdit
