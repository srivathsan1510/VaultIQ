
import { useState } from 'react'
import { Database, ShieldCheck } from 'lucide-react'
import { API_URL } from '../services/api'

export default function Settings() {
  const [compact, setCompact] = useState(
    () => localStorage.getItem('vaultiq_compact') === 'true'
  )

  const [saved, setSaved] = useState(false)

  function savePreferences() {
    localStorage.setItem('vaultiq_compact', String(compact))

    document.documentElement.classList.toggle(
      'compact-mode',
      compact
    )

    setSaved(true)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="overline">WORKSPACE CONFIGURATION</span>
          <h1>Settings</h1>
          <p>Manage your local application preferences.</p>
        </div>
      </div>

      <section className="panel settings-panel">
        <div className="panel-heading">
          <h3>Appearance</h3>
        </div>

        <div className="settings-body">
          <div className="settings-row">
            <div>
              <strong>Interface theme</strong>
              <p className="muted small-text">
                VaultIQ enterprise dark theme
              </p>
            </div>
            <span className="tag">Dark</span>
          </div>

          <div className="settings-row">
            <div>
              <strong>Compact layout</strong>
              <p className="muted small-text">
                Reduce spacing across workspace pages.
              </p>
            </div>

            <input
              type="checkbox"
              className="toggle-input"
              aria-label="Enable compact layout"
              checked={compact}
              onChange={(event) => {
                setCompact(event.target.checked)
                setSaved(false)
              }}
            />
          </div>

          <button
            className="button primary"
            onClick={savePreferences}
          >
            Save preferences
          </button>

          {saved && (
            <p className="success-text" role="status">
              Preferences saved successfully.
            </p>
          )}
        </div>
      </section>

      <section className="panel settings-panel">
        <div className="panel-heading">
          <h3>System configuration</h3>
          <Database size={20} />
        </div>

        <div className="settings-body">
          {[
            ['Application', 'VaultIQ'],
            ['Frontend version', '0.2.0'],
            ['Backend API', API_URL],
            ['Environment', import.meta.env.MODE],
            ['AI provider', 'Not configured'],
            ['Vector database', 'Not connected'],
          ].map(([label, value]) => (
            <div className="settings-row" key={label}>
              <span className="muted">{label}</span>
              <strong className="config-value">{value}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="notice">
        <ShieldCheck size={20} />
        <div>
          <strong>Configuration security</strong>
          <p>
            Private API keys and authentication secrets
            will remain on the backend.
          </p>
        </div>
      </div>
    </>
  )
}
