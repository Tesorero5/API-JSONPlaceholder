import { request } from './client.js'

/**
 * Obtiene el listado completo de publicaciones.
 */
export function getPosts() {
  return request({ method: 'get', url: '/posts' })
}

/**
 * Obtiene una publicación por su identificador.
 */
export function getPostById(id) {
  return request({ method: 'get', url: `/posts/${id}` })
}

/**
 * Crea una nueva publicación.
 */
export function createPost(postData) {
  return request({ method: 'post', url: '/posts', data: postData })
}

/**
 * Edita una publicación existente por su identificador.
 */
export function updatePost(id, postData) {
  return request({ method: 'put', url: `/posts/${id}`, data: postData })
}

/**
 * Elimina una publicación por su identificador.
 */
export function deletePost(id) {
  return request({ method: 'delete', url: `/posts/${id}` })
}
