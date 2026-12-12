import { NavLink, Outlet } from 'react-router-dom'
import './Layout.css'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/users', label: 'Usuarios', end: false },
  { to: '/posts', label: 'Publicaciones', end: false },
]

/**
 * Estructura principal de la aplicación con barra de navegación y área de contenido.
 */
function Layout() {
  return (
    <div className="layout">
      <header className="layout-topbar">
        <span className="layout-brand">API-JSONPlaceholder</span>
      </header>

      <nav className="layout-nav" aria-label="Navegación principal">
        {NAV_ITEMS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive
                ? 'layout-nav-link layout-nav-link--active'
                : 'layout-nav-link'
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <main className="layout-main">
        <div className="layout-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Layout
