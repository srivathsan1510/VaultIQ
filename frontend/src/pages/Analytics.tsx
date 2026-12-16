
import { Activity, Search, Database } from 'lucide-react'
import EmptyState from '../components/EmptyState'

const metrics = [
  {
    title: 'Recall@5',
    description: 'Relevant documents retrieved in the top five results.',
  },
  {
    title: 'Citation accuracy',
    description: 'Correct attribution of answers to document sources.',
  },
  {
    title: 'P95 response latency',
    description: 'Response time at the 95th percentile.',
  },
  {
    title: 'Evaluation pass rate',
    description: 'Percentage of benchmark cases passing evaluation.',
  },
]

export default function Analytics() {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="overline">SYSTEM INTELLIGENCE</span>
          <h1>Performance Analytics</h1>
          <p>
            Monitor retrieval quality and application performance.
          </p>
        </div>

        <span className="tag">Awaiting evaluation data</span>
      </div>

      <div className="metric-grid">
        {metrics.map((metric) => (
          <article className="panel metric-card" key={metric.title}>
            <div className="metric-top">
              <span>{metric.title}</span>
              <Activity size={20} />
            </div>

            <strong className="metric-value">—</strong>
            <span className="muted small-text">
              {metric.description}
            </span>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <h3>Retrieval performance</h3>
          </div>

          <EmptyState
            icon={<Search size={34} />}
            title="No retrieval measurements"
            description="Benchmark results will appear after the evaluation pipeline is connected."
          />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <h3>Response latency</h3>
          </div>

          <EmptyState
            icon={<Database size={34} />}
            title="No latency measurements"
            description="Real response timings will be collected once the RAG engine is operational."
          />
        </section>
      </div>

      <div className="notice">
        <Activity size={20} />
        <div>
          <strong>Evaluation pipeline planned</strong>
          <p>
            Metrics will be calculated from real benchmark
            queries in Phase 8. No simulated performance
            statistics are displayed.
          </p>
        </div>
      </div>
    </>
  )
}
