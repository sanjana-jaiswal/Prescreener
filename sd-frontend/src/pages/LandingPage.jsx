import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { startInterview } from '../services/api'

export default function LandingPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    role: 'AI/ML Engineer',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const roles = [
    'AI/ML Engineer',
    'Data Scientist',
    'Backend Engineer',
    'Frontend Engineer',
    'Full Stack Engineer'
  ]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await startInterview(form)
      const { interview_id } = res.data
      navigate('/interview', { state: { interview_id, role: form.role } })
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-brand-bg text-brand-text antialiased">

      {/* Left Panel - Image Column */}
      <div className="w-full md:w-1/2 min-h-[40vh] md:min-h-screen relative bg-brand-secondary flex items-end p-8 md:p-16 overflow-hidden">
        <img
          alt="Professionals collaborating"
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-65 grayscale hover:grayscale-0 transition-all duration-700"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0mbbpaRqFo36DKekePhbyi8qITdUHXqrcLdqQk4CgdO12clFZ4w8xp-m1olvoo52gljwEgcWflyw7i5GaVTwYMDjwKESXXSrSSpMgb89xSCEVyB4zIqLEk9b0lY7PmWoAmKuxsNIWZKGhrDGF8ySY82qzr_m4EETdQR2o_AS2ZkbzMhXMV8kgOKLEwAsk8FHT5vsoaQc5Qy5HJR8O9Lqz3GFVoYPAV8zWTqrJgYwcf1jxVHSiN_wP-GpqQqM-S64BsyGjI6Nv9q5c"
        />
        <div className="relative z-10 text-brand-text max-w-lg">
          <span className="block font-black tracking-tighter text-4xl md:text-5xl mb-3">
            Prescreener
          </span>
          <div className="h-1.5 w-16 bg-brand-primary mb-6"></div>
          <h2 className="text-2xl md:text-3xl font-light leading-snug">
            Capture the essence of every candidate with precision intelligence.
          </h2>
        </div>
      </div>

      {/* Right Panel - Form Column */}
      <div className="w-full md:w-1/2 min-h-[60vh] md:min-h-screen p-8 md:p-16 flex flex-col justify-center bg-brand-surface border-t md:border-t-0 md:border-l border-brand-border">
        <div className="max-w-md mx-auto w-full">

          <header className="mb-12">
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-text mb-2">
              Registration
            </h1>
            <p className="text-brand-muted leading-relaxed text-sm">
              Prepare for your upcoming interview session. Please provide your professional details to proceed.
            </p>
          </header>

          {error && (
            <div className="mb-6 p-3 bg-brand-secondary/15 text-brand-secondary rounded-lg text-sm border border-brand-secondary/20">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-10">

            <div>
              <label className="block text-xs font-bold text-brand-muted uppercase tracking-widest mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                required
                placeholder="e.g. John Doe"
                className="w-full border-0 border-b border-brand-border focus:border-brand-primary focus:ring-0 outline-none py-3 text-brand-text font-medium placeholder:text-brand-muted/30 bg-transparent transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-muted uppercase tracking-widest mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="john@prescreener.com"
                className="w-full border-0 border-b border-brand-border focus:border-brand-primary focus:ring-0 outline-none py-3 text-brand-text font-medium placeholder:text-brand-muted/30 bg-transparent transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-bold text-brand-muted uppercase tracking-widest mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full border-0 border-b border-brand-border focus:border-brand-primary focus:ring-0 outline-none py-3 text-brand-text font-medium placeholder:text-brand-muted/30 bg-transparent transition-colors"
                />
              </div>

              <div className="relative">
                <label className="block text-xs font-bold text-brand-muted uppercase tracking-widest mb-1">
                  Role
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full border-b border-brand-border focus:border-brand-primary outline-none py-3 text-left text-brand-text font-medium bg-transparent transition-colors flex justify-between items-center cursor-pointer"
                >
                  <span>{form.role}</span>
                  <span className={`text-brand-muted transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}>▾</span>
                </button>
                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                    <div className="absolute left-0 right-0 mt-1 bg-brand-surface border border-brand-border rounded-lg shadow-xl overflow-hidden py-1 z-50">
                      {roles.map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => {
                            setForm({ ...form, role })
                            setDropdownOpen(false)
                          }}
                          className={`w-full text-left px-4 py-3 text-sm cursor-pointer transition-colors duration-150 ${
                            form.role === role
                              ? 'bg-brand-surfaceLight text-brand-primary font-bold'
                              : 'text-brand-text hover:bg-brand-surfaceLight hover:text-brand-primary'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-primary text-brand-bg py-4 px-8 rounded-lg font-bold text-lg shadow-md hover:bg-brand-secondary hover:text-brand-text active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Starting...' : 'Start Interview'}
                {!loading && <span>→</span>}
              </button>
            </div>

          </form>

          <footer className="mt-12 pt-8 border-t border-brand-border space-y-4 flex flex-col items-center">
            <div className="flex items-center gap-4 text-brand-muted text-xs justify-center">
              <div className="flex items-center gap-2">
                <span>🔒</span>
                <span>Encrypted Session</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-brand-border"></div>
              <div className="flex items-center gap-2">
                <span>⏱</span>
                <span>Est. 15 Minutes</span>
              </div>
            </div>
            <p className="text-xs text-brand-muted/70 text-center">
              © 2026 Prescreener. Developed by Sanjana Jaiswal. All rights reserved.
            </p>
          </footer>

        </div>
      </div>

    </div>
  )
}