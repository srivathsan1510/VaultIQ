
import { useState } from 'react'
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import {
  LayoutDashboard,
  MessageSquare,
  Files,
  Activity,
  ShieldCheck,
  History,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import Brand from '../components/Brand'
import StatusBadge from '../components/StatusBadge'
import { useBackendStatus } from '../hooks/useBackendStatus'

const navigation = [
  {
    heading: 'WORKSPACE',
    items: [
      {
        label: 'Overview',
        path: '/workspace',
        icon: LayoutDashboard,
      },
      {
        label: 'AI Assistant',
        path: '/workspace/assistant',
        icon: MessageSquare,
      },
      {
        label: 'Documents',
        path: '/workspace/documents',
        icon: Files,
      },
      {
        label: 'Analytics',
        path: '/workspace/analytics',
        icon: Activity,
      },
    ],
  },
  {
    heading: 'ADMINISTRATION',
    items: [
      {
        label: 'Access Control',
        path: '/workspace/access-control',
        icon: ShieldCheck,
      },
      {
        label: 'Audit Logs',
        path: '/workspace/audit-logs',
        icon: History,
      },
      {
        label: 'Settings',
        path: '/workspace/settings',
        icon: Settings,
      },
    ],
  },
]

export default function WorkspaceLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const status = useBackendStatus()
  const navigate = useNavigate()
  const location = useLocation()

  const name =
    sessionStorage.getItem('vaultiq_demo_name') || 'Demo User'

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

  const currentPage = navigation
    .flatMap((group) => group.items)
    .find((item) => item.path === location.pathname)

  function logout() {
    sessionStorage.removeItem('vaultiq_demo_name')
    navigate('/login', { replace: true })
  }

  return (
    <div className="workspace-layout">
      {menuOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}
      >
        <div className="sidebar-brand">
          <Brand />
          <button
            className="icon-button mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="workspace-selector">
          <div className="workspace-avatar">V</div>
          <div>
            <strong>VaultIQ Workspace</strong>
            <small>Development environment</small>
          </div>
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.heading}>
              <div className="nav-heading">
                {group.heading}
              </div>

              {group.items.map(({ label, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/workspace'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'active' : ''}`
                  }
                >
                  <Icon size={19} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-version">
            <span className="status-dot" />
            Development build v0.2.0
          </div>

          <div className="profile">
            <div className="avatar">{initials}</div>
            <div className="profile-details">
              <strong>{name}</strong>
              <small>Demo workspace</small>
            </div>

            <button
              className="icon-button"
              onClick={logout}
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="topbar">
          <div className="breadcrumbs">
            <button
              className="icon-button mobile-menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <span>Workspace</span>
            <span>/</span>
            <strong>{currentPage?.label || 'Page'}</strong>
          </div>

          <StatusBadge status={status} />
        </header>

        <main className="page-content">
          <Outlet context={{ status }} />
        </main>

        <footer className="workspace-footer">
          <span>VaultIQ © 2026</span>
          <span>Development preview · v0.2.0</span>
        </footer>
      </div>
    </div>
  )
}
