
import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link to="/" className="brand">
      <div className="brand-icon">
        <ShieldCheck size={26} />
      </div>

      <div>
        <div className="brand-name">VaultIQ</div>
        <div className="brand-caption">
          Enterprise Intelligence
        </div>
      </div>
    </Link>
  )
}
