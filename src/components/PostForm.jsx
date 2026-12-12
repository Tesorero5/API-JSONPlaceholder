import { useState } from 'react'
import './PostForm.css'

/**
 * Formulario reutilizable y controlado para crear o editar una publicación.
 */
function PostForm({
  initialValues = { title: '', body: '' },
  onSubmit,
  submitLabel = 'Guardar publicación',
  isSubmitting = false,
}) {
  const [title, setTitle] = useState(() => initialValues?.title ?? '')
  const [body, setBody] = useState(() => initialValues?.body ?? '')
  const [errors, setErrors] = useState({ title: '', body: '' })

  function handleTitleChange(event) {
    setTitle(event.target.value)
    if (errors.title) {
      setErrors((prev) => ({ ...prev, title: '' }))
    }
  }

  function handleBodyChange(event) {
    setBody(event.target.value)
    if (errors.body) {
      setErrors((prev) => ({ ...prev, body: '' }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedBody = body.trim()
    const nextErrors = {
      title: trimmedTitle ? '' : 'El título es obligatorio.',
      body: trimmedBody ? '' : 'El contenido es obligatorio.',
    }

    if (nextErrors.title || nextErrors.body) {
      setErrors(nextErrors)
      return
    }

    setErrors({ title: '', body: '' })
    if (onSubmit) {
      onSubmit({ title: trimmedTitle, body: trimmedBody })
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <div className="post-form__field">
        <label htmlFor="post-title" className="post-form__label">
          Título
        </label>
        <input
          id="post-title"
          name="title"
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Escribe el título de la publicación"
          className={errors.title ? 'post-form__input--error' : undefined}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'post-title-error' : undefined}
          disabled={isSubmitting}
        />
        {errors.title && (
          <p id="post-title-error" className="post-form__error" role="alert">
            {errors.title}
          </p>
        )}
      </div>

      <div className="post-form__field">
        <label htmlFor="post-body" className="post-form__label">
          Contenido
        </label>
        <textarea
          id="post-body"
          name="body"
          rows={6}
          value={body}
          onChange={handleBodyChange}
          placeholder="Escribe el contenido de la publicación"
          className={
            errors.body
              ? 'post-form__textarea post-form__input--error'
              : 'post-form__textarea'
          }
          aria-invalid={Boolean(errors.body)}
          aria-describedby={errors.body ? 'post-body-error' : undefined}
          disabled={isSubmitting}
        />
        {errors.body && (
          <p id="post-body-error" className="post-form__error" role="alert">
            {errors.body}
          </p>
        )}
      </div>

      <div className="post-form__actions">
        <button
          type="submit"
          className="post-form__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Guardando...' : submitLabel}
        </button>
      </div>
    </form>
  )
}

export default PostForm
