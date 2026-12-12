import { useState } from 'react'
import { deletePost } from '../api/postsApi.js'

/**
 * Hook reutilizable para confirmar, eliminar una publicación en la API y actualizar el estado local.
 */
function useDeletePost(setPosts) {
  const [deletingId, setDeletingId] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [deleteSuccess, setDeleteSuccess] = useState('')

  async function handleDeletePost(post) {
    const confirmed = window.confirm(
      `¿Seguro que deseas eliminar la publicación "${post.title}"?`,
    )
    if (!confirmed) return

    setDeletingId(post.id)
    setDeleteError('')
    setDeleteSuccess('')

    try {
      await deletePost(post.id)
      setPosts((prev) => prev.filter((item) => item.id !== post.id))
      setDeleteSuccess('Publicación eliminada correctamente.')
    } catch (err) {
      setDeleteError(
        err.message ||
          'No se pudo eliminar la publicación. Intenta nuevamente.',
      )
    } finally {
      setDeletingId(null)
    }
  }

  return {
    deletingId,
    deleteError,
    deleteSuccess,
    handleDeletePost,
  }
}

export default useDeletePost
