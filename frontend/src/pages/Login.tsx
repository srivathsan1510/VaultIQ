
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  ArrowRight,
  Database,
  Search,
} from 'lucide-react'
import Brand from '../components/Brand'

export default function Login() {
  const [name, setName] = useState('Srivathsan S.')
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim()) return

    sessionStorage.setItem('vaultiq_demo_name', name.trim())
    navigate('/workspace')
  }

  return (
    <div className="login-layout">
      <section className="login-showcase">
        <Brand />

        <div className="login-message">
          <div className="showcase-icon">
            <ShieldCheck size={48} />
          </div>

          <h1>
            Knowledge is power.
            <span>Protect it.</span>
          </h1>

          <p>
            A unified workspace designed for intelligent
            and secure enterprise knowledge retrieval.
          </p>

          <div className="showcase-feature">
            <Search size={20} />
            Intelligent knowledge discovery
          </div>

          <div className="showcase-feature">
            <Database size={20} />
            Centralised document intelligence
          </div>

          <div className="showcase-feature">
            <ShieldCheck size={20} />
            Permission-aware architecture
          </div>
        </div>

        <span className="muted">
          VaultIQ · Enterprise Intelligence
        </span>
      </section>

      <section className="login-form-section">
        <div className="login-form">
          <Link to="/" className="back-link">
            ← Back to home
          </Link>

          <span className="overline">WORKSPACE ACCESS</span>

          <h2>Welcome to VaultIQ</h2>

          <p className="muted">
            Enter the demonstration workspace.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="display-name">
              Display name
            </label>

            <input
              id="display-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              maxLength={60}
              required
            />

            <button
              type="submit"
              className="button primary full-width"
              disabled={!name.trim()}
            >
              Enter demo workspace
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="notice">
            <ShieldCheck size={20} />
            <div>
              <strong>Development preview</strong>
              <p>
                This is a demonstration session.
                Secure authentication will be implemented
                in Phase 3.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
