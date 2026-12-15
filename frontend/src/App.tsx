
import { useEffect, useState } from 'react'
import {
  ShieldCheck,
  Database,
  Search,
  LockKeyhole,
  Activity,
  ArrowRight,
  Layers3,
  Code2,
  RefreshCw,
} from 'lucide-react'

const API_URL =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const features = [
  {
    icon: Database,
    title: 'Document Intelligence',
    description:
      'Transform enterprise documents into searchable knowledge.',
  },
  {
    icon: Search,
    title: 'Hybrid Retrieval',
    description:
      'Combine semantic understanding with precise keyword search.',
  },
  {
    icon: LockKeyhole,
    title: 'Enterprise Security',
    description:
      'Protect organisational knowledge with role-based access.',
  },
  {
    icon: Activity,
    title: 'Performance Analytics',
    description:
      'Measure retrieval quality, reliability and response latency.',
  },
]

function App() {
  const [status, setStatus] = useState<
    'checking' | 'online' | 'offline'
  >('checking')

  const checkBackend = async () => {
    setStatus('checking')

    try {
      const response = await fetch(
        `${API_URL}/api/v1/health`
      )

      if (!response.ok) {
        throw new Error('Backend unavailable')
      }

      const data = await response.json()

      setStatus(
        data.status === 'healthy' ? 'online' : 'offline'
      )
    } catch {
      setStatus('offline')
    }
  }

  useEffect(() => {
    void checkBackend()
  }, [])

  return (
    <div className="min-h-screen bg-[#080e1a] text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2.5">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                VaultIQ
              </h1>
              <p className="text-xs text-slate-500">
                Enterprise Intelligence
              </p>
            </div>
          </div>

          <a
            href="https://github.com/srivathsan1510"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition hover:text-white"
            aria-label="GitHub profile"
          >
            <Code2 size={23} />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-20">
        <section className="mx-auto max-w-4xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <Layers3 size={15} />
            Enterprise Knowledge Platform
          </div>

          <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Your knowledge.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Securely unlocked.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-400">
            An intelligent enterprise platform designed to
            retrieve, understand and protect organisational
            knowledge through secure AI-powered search.
          </p>

          <a
            href={`${API_URL}/docs`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-500"
          >
            Explore API
            <ArrowRight size={18} />
          </a>

          <div className="mt-7 flex items-center justify-center gap-3">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                status === 'online'
                  ? 'bg-emerald-400'
                  : status === 'offline'
                    ? 'bg-red-400'
                    : 'animate-pulse bg-amber-400'
              }`}
            />

            <span className="text-sm text-slate-400">
              {status === 'online'
                ? 'Backend operational'
                : status === 'offline'
                  ? 'Backend disconnected'
                  : 'Checking backend connection...'}
            </span>

            <button
              onClick={checkBackend}
              aria-label="Refresh backend status"
              className="text-slate-500 transition hover:text-white"
            >
              <RefreshCw size={15} />
            </button>
          </div>
        </section>

        <section className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-blue-500/40"
              >
                <div className="mb-5 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <Icon size={23} />
                </div>

                <h3 className="mb-3 font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>

                <span className="mt-5 inline-block text-xs text-slate-500">
                  Planned module
                </span>
              </article>
            )
          })}
        </section>
      </main>

      <footer className="border-t border-slate-800 px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 text-xs text-slate-500">
          <span>
            VaultIQ — Developed by Srivathsan S.
          </span>
          <span>Version 0.1.0 | Development Build</span>
        </div>
      </footer>
    </div>
  )
}

export default App
