
import {
  ArrowRight,
  Database,
  Search,
  ShieldCheck,
  Activity,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from '../components/Brand'
import StatusBadge from '../components/StatusBadge'
import { useBackendStatus } from '../hooks/useBackendStatus'
import { API_URL } from '../services/api'

const features = [
  {
    icon: Database,
    title: 'Document Intelligence',
    description:
      'Transform unstructured documents into accessible organisational knowledge.',
  },
  {
    icon: Search,
    title: 'Intelligent Retrieval',
    description:
      'Combine semantic understanding with precise keyword-based retrieval.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    description:
      'Designed for permission-aware access and secure knowledge management.',
  },
  {
    icon: Activity,
    title: 'Performance Insights',
    description:
      'Evaluate retrieval quality, response latency and system reliability.',
  },
]

export default function Landing() {
  const status = useBackendStatus()

  return (
    <div className="landing">
      <header className="landing-header">
        <Brand />

        <nav className="landing-nav">
          <a href="#features" className="nav-text">
            Features
          </a>
          <Link to="/login" className="button secondary">
            Sign in
          </Link>
          <Link to="/login" className="button primary">
            Get started
            <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" />

          <span className="eyebrow">
            <ShieldCheck size={15} />
            THE FUTURE OF ENTERPRISE KNOWLEDGE
          </span>

          <h1>
            Intelligence without boundaries.
            <span>Security without compromise.</span>
          </h1>

          <p>
            One intelligent workspace for your
            organisation's documents, insights and
            knowledge. Designed for secure,
            citation-grounded AI retrieval.
          </p>

          <div className="hero-actions">
            <Link to="/login" className="button primary large">
              Launch workspace
              <ArrowRight size={19} />
            </Link>

            <a
              href={`${API_URL}/docs`}
              target="_blank"
              rel="noreferrer"
              className="button secondary large"
            >
              Explore API
            </a>
          </div>

          <StatusBadge status={status} />

          <div className="development-label">
            Independent portfolio project · Development preview
          </div>
        </section>

        <section id="features" className="landing-features">
          <div className="section-heading">
            <span className="overline">PLATFORM VISION</span>
            <h2>Built for intelligent organisations</h2>
            <p>
              A unified architecture for secure
              enterprise knowledge retrieval.
            </p>
          </div>

          <div className="feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="panel feature-card" key={title}>
                <div className="feature-icon">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="tag">Planned capability</span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <Brand />
        <p>Developed by Srivathsan S.</p>
        <a
          href="https://github.com/srivathsan1510/VaultIQ"
          target="_blank"
          rel="noreferrer"
        >
          View source code
        </a>
      </footer>
    </div>
  )
}
