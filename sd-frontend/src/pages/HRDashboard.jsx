import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listInterviews } from '../services/api'

export default function HRDashboard() {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    listInterviews()
      .then((res) => setInterviews(res.data))
      .catch(() => setError('Failed to load interviews'))
      .finally(() => setLoading(false))
  }, [])

  const getInitials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  const getStatusStyle = (status) => {
    switch (status) {
      case 'completed': return 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/30'
      case 'in_progress': return 'bg-brand-primary/10 text-brand-primary border border-brand-primary/30'
      case 'scheduled': return 'bg-brand-surface border border-brand-muted/20 text-brand-muted'
      case 'failed': return 'bg-brand-secondary/10 text-brand-secondary border border-brand-secondary/30'
      default: return 'bg-brand-surface border border-brand-border text-brand-muted'
    }
  }

  const getVerdictStyle = (verdict) => {
    switch (verdict) {
      case 'strong_yes': return 'bg-brand-primary/20 text-brand-primary border border-brand-primary/40'
      case 'yes': return 'bg-brand-primary/10 text-brand-primary/90 border border-brand-primary/20'
      case 'no': return 'bg-brand-secondary/10 text-brand-secondary border border-brand-secondary/30'
      case 'strong_no': return 'bg-rose-950/40 text-rose-400 border border-rose-500/30'
      default: return 'bg-brand-surface border border-brand-border text-brand-muted'
    }
  }

  const getDotStyle = (verdict) => {
    switch (verdict) {
      case 'strong_yes':
      case 'yes': return 'bg-brand-primary'
      case 'no':
      case 'strong_no': return 'bg-brand-secondary'
      default: return 'bg-brand-muted'
    }
  }

  const completedCount = interviews.filter(i => i.status === 'completed').length
  const inProgressCount = interviews.filter(i => i.status === 'in_progress').length
  const avgScore = interviews.filter(i => i.score).length > 0
    ? (interviews.reduce((acc, i) => acc + (i.score || 0), 0) / interviews.filter(i => i.score).length).toFixed(1)
    : '—'

  const filteredInterviews = interviews.filter((interview) => {
    const name = interview.candidate?.full_name?.toLowerCase() || ''
    const email = interview.candidate?.email?.toLowerCase() || ''
    const role = interview.candidate?.role?.toLowerCase() || ''
    const query = searchQuery.toLowerCase()
    return name.includes(query) || email.includes(query) || role.includes(query)
  })

  return (
    <div className="bg-brand-bg text-brand-text antialiased overflow-x-hidden min-h-screen flex flex-col">

      {/* Main Content */}
      <main className="min-h-screen flex flex-col w-full">

        {/* Header */}
        <header className="bg-brand-surface/85 backdrop-blur-md sticky top-0 z-40 border-b border-brand-border">
          <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-brand-bg font-bold text-sm">
                P
              </div>
              <h1 className="text-lg font-bold tracking-tight text-brand-text">
                Prescreener Candidate Pool
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <input
                className="pl-4 pr-4 py-2 bg-brand-bg border border-brand-border rounded-lg text-sm w-64 text-brand-text placeholder-brand-muted/40 focus:outline-none focus:ring-1 focus:ring-brand-primary/45"
                placeholder="Search candidates..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 flex-1 bg-brand-bg max-w-screen-2xl mx-auto w-full">

          {/* Stats Grid */}
          <div className="grid grid-cols-12 gap-6 mb-10">
            <div className="col-span-12 md:col-span-4 bg-brand-surface p-6 rounded-xl border border-brand-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-brand-muted uppercase tracking-wider">Total Candidates</p>
                <span className="text-brand-primary bg-brand-primary/10 p-2 rounded-lg text-lg">👥</span>
              </div>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-brand-text">{interviews.length}</h3>
                <span className="text-xs text-brand-primary font-semibold bg-brand-primary/10 px-2 py-0.5 rounded-full">Total</span>
              </div>
            </div>

            <div className="col-span-12 md:col-span-4 bg-brand-surface p-6 rounded-xl border border-brand-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-brand-muted uppercase tracking-wider">Live Sessions</p>
                <span className="text-brand-primary bg-brand-primary/10 p-2 rounded-lg text-lg">🎙</span>
              </div>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-brand-text">{inProgressCount}</h3>
                <span className="text-xs text-brand-muted font-medium">Currently active</span>
              </div>
            </div>

            <div className="col-span-12 md:col-span-4 bg-brand-surface p-6 rounded-xl border border-brand-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-brand-muted uppercase tracking-wider">Average Score</p>
                <span className="text-brand-primary bg-brand-primary/10 p-2 rounded-lg text-lg">📈</span>
              </div>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-brand-text">{avgScore}</h3>
                <span className="text-xs text-brand-muted font-medium">Out of 100</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-brand-surface rounded-2xl border border-brand-border overflow-hidden shadow-sm">
            <div className="px-8 py-6 border-b border-brand-border flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-brand-text">Recent Applications</h2>
                <p className="text-sm text-brand-muted">
                  Managing {interviews.length} candidate{interviews.length !== 1 ? 's' : ''} · {completedCount} completed
                </p>
              </div>
            </div>

            {loading && (
              <div className="text-center py-20 text-brand-muted">Loading...</div>
            )}

            {error && (
              <div className="text-center py-20 text-brand-secondary">{error}</div>
            )}

            {!loading && !error && interviews.length === 0 && (
              <div className="text-center py-20 text-brand-muted">No interviews yet.</div>
            )}

            {!loading && !error && interviews.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-brand-surfaceLight/40">
                      {['Candidate Name', 'Role', 'Status', 'Verdict', 'Score', 'Date'].map((h) => (
                        <th key={h} className="px-8 py-4 font-semibold text-xs text-brand-muted uppercase tracking-wider border-b border-brand-border">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {filteredInterviews.map((interview) => (
                      <tr
                        key={interview.id}
                        onClick={() => navigate(`/hr/interview/${interview.id}`)}
                        className="hover:bg-brand-surfaceLight/50 transition-colors cursor-pointer"
                      >
                        <td className="px-8 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-xs">
                              {getInitials(interview.candidate.full_name)}
                            </div>
                            <div>
                              <p className="font-semibold text-brand-text text-sm">{interview.candidate.full_name}</p>
                              <p className="text-xs text-brand-muted">{interview.candidate.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-brand-text font-medium">{interview.candidate.role}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase border ${getStatusStyle(interview.status)}`}>
                            {interview.status?.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border uppercase ${getVerdictStyle(interview.verdict)}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${getDotStyle(interview.verdict)}`} />
                            {interview.verdict?.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-bold text-brand-primary">
                            {interview.score !== null ? `${interview.score}%` : '—'}
                          </span>
                        </td>
                        <td className="px-8 py-4">
                          <span className="text-sm text-brand-muted">
                            {new Date(interview.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="px-8 py-4 bg-brand-surfaceLight/20 flex justify-between items-center text-xs text-brand-muted border-t border-brand-border">
              <p>Showing {filteredInterviews.length} candidate{filteredInterviews.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="flex justify-center items-center px-12 py-8 w-full bg-brand-surface border-t border-brand-border">
          <p className="text-xs text-brand-muted text-center">© 2026 Prescreener. Developed by Sanjana Jaiswal. All rights reserved.</p>
        </footer>

      </main>
    </div>
  )
}