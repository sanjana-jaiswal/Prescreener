import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-brand-surface border-b border-brand-border px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold text-brand-primary hover:text-brand-secondary transition-colors">
        Prescreener
      </Link>
      <Link
        to="/hr/dashboard"
        className="text-sm text-brand-muted hover:text-brand-primary transition-colors font-medium"
      >
        HR Dashboard
      </Link>
    </nav>
  )
}