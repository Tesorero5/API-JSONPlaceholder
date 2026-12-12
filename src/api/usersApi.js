import { request } from './client.js'

/**
 * Obtiene el listado completo de usuarios.
 */
export function getUsers() {
  return request({ method: 'get', url: '/users' })
}

/**
 * Obtiene un usuario por su identificador.
 */
export function getUserById(id) {
  return request({ method: 'get', url: `/users/${id}` })
}

/**
 * Obtiene las publicaciones de un usuario por su identificador.
 */
export function getUserPosts(userId) {
  return request({ method: 'get', url: `/users/${userId}/posts` })
}
