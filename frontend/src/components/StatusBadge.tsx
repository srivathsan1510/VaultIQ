
import type { BackendStatus } from '../hooks/useBackendStatus'

interface Props {
  status: BackendStatus
}

export default function StatusBadge({ status }: Props) {
  const labels = {
    checking: 'Checking connection',
    online: 'Backend operational',
    offline: 'Backend disconnected',
  }

  return (
    <span
      className={`status-badge ${status}`}
      role="status"
    >
      <span className="status-dot" />
      {labels[status]}
    </span>
  )
}
