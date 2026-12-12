import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Ejecuta una solicitud HTTP mediante la instancia compartida de Axios y devuelve `response.data`.
 */
export async function request(config) {
  try {
    const response = await apiClient.request(config)
    return response.data
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Error al comunicarse con el servidor.'
    throw new Error(message, { cause: error })
  }
}

export default apiClient
