
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom'

import WorkspaceLayout from './layouts/WorkspaceLayout'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Assistant from './pages/Assistant'
import Documents from './pages/Documents'
import Analytics from './pages/Analytics'
import AccessControl from './pages/AccessControl'
import AuditLogs from './pages/AuditLogs'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

function DemoSession() {
  const name = sessionStorage.getItem('vaultiq_demo_name')

  return name
    ? <Outlet />
    : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        <Route element={<DemoSession />}>
          <Route path="/workspace" element={<WorkspaceLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="documents" element={<Documents />} />
            <Route path="analytics" element={<Analytics />} />
            <Route
              path="access-control"
              element={<AccessControl />}
            />
            <Route path="audit-logs" element={<AuditLogs />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
