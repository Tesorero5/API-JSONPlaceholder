import { useEffect, useState } from 'react'
import { getUsers } from '../api/usersApi.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import LoadingIndicator from '../components/LoadingIndicator.jsx'
import UserCard from '../components/UserCard.jsx'
import './Users.css'

/**
 * Página de listado de usuarios obtenidos desde la API.
 */
function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true

    async function fetchUsers() {
      try {
        const data = await getUsers()
        if (isActive) {
          setUsers(Array.isArray(data) ? data : [])
          setError('')
        }
      } catch (err) {
        if (isActive) {
          setError(
            err.message ||
              'No se pudieron cargar los usuarios. Intenta nuevamente.',
          )
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    fetchUsers()

    return () => {
      isActive = false
    }
  }, [])

  return (
    <section className="users-page">
      <header className="users-page__header">
        <h1>Usuarios</h1>
        <p className="users-page__subtitle">
          Directorio de usuarios registrados en JSONPlaceholder.
        </p>
      </header>

      {loading && <LoadingIndicator message="Cargando usuarios..." />}

      {!loading && error && <ErrorMessage message={error} />}

      {!loading && !error && users.length === 0 && (
        <EmptyState message="No hay usuarios disponibles." />
      )}

      {!loading && !error && users.length > 0 && (
        <div className="users-page__grid">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Users
