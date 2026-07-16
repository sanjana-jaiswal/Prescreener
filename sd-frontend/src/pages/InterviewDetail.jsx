import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getInterview } from '../services/api'

export default function InterviewDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [interview, setInterview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getInterview(id)
      .then((res) => setInterview(res.data))
      .catch(() => setError('Failed to load interview'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center">
      <p className="text-brand-muted text-sm">Loading report...</p>
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center">
      <p className="text-brand-secondary text-sm">{error}</p>
    </div>
  )

  return (
    <div className="bg-brand-bg min-h-screen font-sans antialiased text-brand-text">

      {/* Header */}
      <header className="bg-brand-surface sticky top-0 z-50 border-b border-brand-border">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <div className="text-xl font-bold text-brand-primary tracking-tight">
            Prescreener
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('/hr/dashboard')}
              className="text-sm text-brand-primary font-semibold hover:underline cursor-pointer"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-6 py-12 space-y-12">

        {/* Title Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-brand-primary text-xs font-bold uppercase tracking-widest">
              Interview Report
            </span>
            <div className="h-px flex-grow bg-brand-border" />
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-brand-text">
            {interview.candidate.full_name}
          </h1>
        </section>

        {/* Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Details Card */}
          <div className="lg:col-span-8 bg-brand-surface rounded-xl p-8 space-y-8 shadow-md border border-brand-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-brand-muted font-bold">Email Address</p>
                <p className="text-lg font-medium text-brand-text">{interview.candidate.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-brand-muted font-bold">Phone Number</p>
                <p className="text-lg font-medium text-brand-text">{interview.candidate.phone}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-brand-muted font-bold">Role Applied</p>
                <p className="text-lg font-medium text-brand-text">{interview.candidate.role}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-brand-muted font-bold">Assessment Date</p>
                <p className="text-lg font-medium text-brand-text">
                  {new Date(interview.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Score & Verdict Card */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="bg-brand-surface border border-brand-border p-8 rounded-xl flex flex-col justify-center items-center text-center shadow-md">
              <p className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-4">
                Final Score
              </p>
              <div className="text-6xl font-black text-brand-primary tracking-tighter">
                {interview.score !== null ? `${interview.score}%` : '—'}
              </div>
              <div className="mt-6 flex gap-3 flex-wrap justify-center">
                <span className="px-3 py-1 bg-brand-surfaceLight text-brand-muted text-xs font-bold uppercase tracking-wider rounded-full border border-brand-border">
                  {interview.status?.replace('_', ' ')}
                </span>
                <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-wider rounded-full border border-brand-primary/20">
                  {interview.verdict?.replace('_', ' ')}
                </span>
              </div>
            </div>

            {interview.duration_seconds && (
              <div className="bg-brand-surfaceLight/30 border border-brand-border p-8 rounded-xl flex items-center justify-between shadow-sm">
                <span className="text-xs uppercase tracking-widest text-brand-muted font-bold">
                  Session Duration
                </span>
                <span className="text-xl font-bold text-brand-text">
                  {Math.floor(interview.duration_seconds / 60)}m {interview.duration_seconds % 60}s
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Transcript Section */}
        {interview.transcript && (
          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-brand-text">
                Interview Transcript
              </h2>
              <div className="h-px flex-grow bg-brand-border" />
            </div>
            <div className="bg-brand-surface border border-brand-border rounded-xl p-10 shadow-md space-y-8">
              {interview.transcript.split('\n').filter(Boolean).map((line, i) => {
                const isAI = line.startsWith('AI:')
                return (
                  <div key={i} className="flex gap-6 max-w-4xl">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold ${isAI ? 'bg-brand-primary text-brand-bg' : 'bg-brand-surfaceLight text-brand-text border border-brand-border'}`}>
                      {isAI ? 'AI' : 'C'}
                    </div>
                    <div className="space-y-2">
                      <p className={`text-xs uppercase tracking-widest font-bold ${isAI ? 'text-brand-primary' : 'text-brand-muted'}`}>
                        {isAI ? 'AI Intelligence' : 'Candidate'}
                      </p>
                      <div className="bg-brand-surfaceLight/50 p-6 rounded-r-2xl rounded-bl-2xl border border-brand-border">
                        <p className="text-brand-text leading-relaxed text-lg italic">
                          "{line.replace('AI:', '').replace('Candidate:', '').trim()}"
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Q&A Section */}
        {interview.questions.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-brand-text">
                Recorded Question Analysis
              </h2>
              <div className="h-px flex-grow bg-brand-border" />
            </div>
            <div className="space-y-4">
              {interview.questions.map((q, i) => (
                <div
                  key={q.id}
                  className="bg-brand-surface p-8 rounded-xl border-l-4 border-brand-primary border border-brand-border shadow-md transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-8">
                    <div className="flex-shrink-0">
                      <span className="text-4xl font-black text-brand-border tracking-tighter">
                        Q{i + 1}
                      </span>
                    </div>
                    <div className="flex-grow space-y-4">
                      <div className="pb-4 border-b border-brand-border">
                        <p className="text-brand-text text-lg font-medium">
                          "{q.question_text}"
                        </p>
                      </div>
                      {q.candidate_answer && (
                        <div className="pb-4">
                          <p className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-2">
                            Candidate Response
                          </p>
                          <p className="text-brand-text leading-relaxed opacity-95">
                            {q.candidate_answer}
                          </p>
                        </div>
                      )}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-brand-primary" />
                          <p className="text-xs text-brand-muted font-bold">
                            Rating: <span className="font-extrabold text-brand-primary">{q.rating}/3</span>
                          </p>
                        </div>
                        {q.keywords_matched?.length > 0 && (
                          <div className="flex gap-2 flex-wrap">
                            {q.keywords_matched.map((kw, j) => (
                              <span key={j} className="text-xs bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded-full font-semibold border border-brand-primary/20">
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-brand-surface py-12 px-6 border-t border-brand-border mt-12">
        <div className="flex justify-center items-center w-full max-w-screen-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-brand-muted font-bold text-center">
            © 2026 Prescreener. Developed by Sanjana Jaiswal. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}