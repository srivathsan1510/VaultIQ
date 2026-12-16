
import { Link } from 'react-router-dom'
import { Search, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="showcase-icon">
        <Search size={42} />
      </div>

      <span className="overline">ERROR 404</span>

      <h1>Page not found</h1>

      <p className="muted">
        The page you are looking for does not exist.
      </p>

      <Link to="/" className="button primary">
        Return to home
        <ArrowRight size={18} />
      </Link>
    </div>
  )
}
