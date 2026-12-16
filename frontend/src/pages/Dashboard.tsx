
import {
  Files,
  MessageSquare,
  Activity,
  Database,
  ArrowRight,
  Search,
} from 'lucide-react'
import { Link, useOutletContext } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import type { BackendStatus } from '../hooks/useBackendStatus'

export default function Dashboard() {
  const { status } =
    useOutletContext<{ status: BackendStatus }>()

  const name =
    sessionStorage.getItem('vaultiq_demo_name') || 'Demo User'

  const metrics = [
    {
      label: 'Indexed documents',
      value: '0',
      detail: 'Document indexing not connected',
      icon: Files,
    },
    {
      label: 'AI conversations',
      value: '0',
      detail: 'AI engine not connected',
      icon: MessageSquare,
    },
    {
      label: 'Retrieval accuracy',
      value: '—',
      detail: 'Awaiting evaluation data',
      icon: Activity,
    },
    {
      label: 'Backend status',
      value:
        status === 'online'
          ? 'Online'
          : status === 'offline'
            ? 'Offline'
            : 'Checking',
      detail: 'Live API health monitoring',
      icon: Database,
    },
  ]

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="overline">WORKSPACE OVERVIEW</span>
          <h1>Welcome back, {name.split(' ')[0]}</h1>
          <p>
            Your enterprise knowledge, intelligently connected.
          </p>
        </div>

        <Link to="/workspace/documents" className="button primary">
          <Files size={17} />
          Manage documents
        </Link>
      </div>

      <div className="metric-grid">
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <article className="panel metric-card" key={label}>
            <div className="metric-top">
              <span>{label}</span>
              <div className="feature-icon small">
                <Icon size={19} />
              </div>
            </div>

            <strong className="metric-value">{value}</strong>
            <span className="muted small-text">{detail}</span>
          </article>
        ))}
      </div>

      <section className="assistant-banner">
        <div>
          <span className="eyebrow">
            <Search size={14} />
            INTELLIGENT KNOWLEDGE DISCOVERY
          </span>

          <h2>Ask your knowledge base</h2>

          <p>
            Explore the AI workspace designed for
            citation-grounded answers across your
            enterprise documents.
          </p>

          <Link
            to="/workspace/assistant"
            className="button primary"
          >
            Open AI Assistant
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="banner-art">
          <MessageSquare size={92} strokeWidth={1} />
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <h3>Recent documents</h3>
            <Link to="/workspace/documents" className="text-link">
              View all
            </Link>
          </div>

          <EmptyState
            icon={<Files size={32} />}
            title="No indexed documents"
            description="Document ingestion will be connected in Phase 4."
            action={
              <Link
                to="/workspace/documents"
                className="button secondary"
              >
                Open document library
              </Link>
            }
          />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <h3>System readiness</h3>
          </div>

          <div className="readiness-list">
            {[
              ['Frontend interface', 'Ready'],
              ['FastAPI backend', status],
              ['Authentication', 'Planned'],
              ['Document ingestion', 'Planned'],
              ['RAG engine', 'Planned'],
              ['Evaluation pipeline', 'Planned'],
            ].map(([label, value]) => (
              <div className="readiness-row" key={label}>
                <span>{label}</span>
                <span
                  className={`tag ${
                    value === 'Ready' || value === 'online'
                      ? 'positive'
                      : ''
                  }`}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
