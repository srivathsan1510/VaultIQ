
import { History, ShieldCheck } from 'lucide-react'
import EmptyState from '../components/EmptyState'

export default function AuditLogs() {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="overline">SECURITY MONITORING</span>
          <h1>Audit Logs</h1>
          <p>
            Monitor security events and workspace activity.
          </p>
        </div>

        <span className="tag">Logging not connected</span>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <h3>Workspace activity</h3>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Resource</th>
                <th>Result</th>
              </tr>
            </thead>
          </table>
        </div>

        <EmptyState
          icon={<History size={36} />}
          title="No audit events recorded"
          description="Server-side audit events will be available when authentication and activity logging are connected."
        />
      </section>

      <div className="notice">
        <ShieldCheck size={20} />
        <div>
          <strong>Planned security monitoring</strong>
          <p>
            Login attempts, document access, permission
            changes and retrieval requests will be
            recorded by the backend.
          </p>
        </div>
      </div>
    </>
  )
}
