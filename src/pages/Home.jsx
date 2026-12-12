import { Link } from 'react-router-dom'
import './Home.css'

const FEATURES = [
  'Consultar el listado completo de usuarios y explorar el detalle de cada perfil junto con sus publicaciones.',
  'Visualizar el listado general de publicaciones obtenidas desde la API.',
  'Crear nuevas publicaciones y editar o eliminar publicaciones existentes mediante formularios validados.',
]

/**
 * Página principal con la descripción general de la aplicación y accesos directos.
 */
function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <span className="home-badge">JSONPlaceholder REST API</span>
        <h1 className="home-title">Panel de administración de contenido</h1>
        <p className="home-subtitle">
          Aplicación web construida con React y Axios para consultar y gestionar
          usuarios y publicaciones mediante la API pública JSONPlaceholder.
        </p>
      </header>

      <section className="home-section" aria-labelledby="home-about-title">
        <h2 id="home-about-title" className="home-section-title">
          ¿Qué hace esta aplicación?
        </h2>
        <div className="home-card">
          <ul className="home-list">
            {FEATURES.map((feature) => (
              <li key={feature}>• {feature}</li>
            ))}
          </ul>
          <p className="home-note">
            Nota: JSONPlaceholder simula las operaciones de creación, edición y
            eliminación. Las respuestas son válidas, pero no persisten en el
            servidor y se reflejan en el estado local de la interfaz.
          </p>
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-nav-title">
        <h2 id="home-nav-title" className="home-section-title">
          Explorar recursos
        </h2>
        <div className="home-actions-grid">
          <article className="home-action-card">
            <div className="home-action-body">
              <span className="home-badge">/users</span>
              <h3 className="home-action-title">Usuarios</h3>
              <p className="home-text">
                Consulta el directorio de usuarios, sus datos de contacto y las
                publicaciones asociadas a cada uno.
              </p>
            </div>
            <Link to="/users" className="home-action-link">
              Ir a usuarios
            </Link>
          </article>

          <article className="home-action-card">
            <div className="home-action-body">
              <span className="home-badge">/posts</span>
              <h3 className="home-action-title">Publicaciones</h3>
              <p className="home-text">
                Revisa todas las publicaciones disponibles, crea nuevas entradas
                o edita y elimina las existentes.
              </p>
            </div>
            <Link to="/posts" className="home-action-link">
              Ir a publicaciones
            </Link>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Home
