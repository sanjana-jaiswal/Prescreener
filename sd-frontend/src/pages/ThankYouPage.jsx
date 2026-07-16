import { useNavigate } from 'react-router-dom'

export default function ThankYouPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-brand-bg text-brand-text antialiased min-h-screen flex flex-col">

      {/* Header */}
      <header className="bg-brand-surface/70 backdrop-blur-lg sticky top-0 z-50 border-b border-brand-border">
        <nav className="flex justify-between items-center w-full px-8 py-4 max-w-screen-xl mx-auto">
          <span className="text-xl font-bold tracking-tighter text-brand-primary">
            Prescreener
          </span>
        </nav>
      </header>

      {/* Main */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-24">
        <div className="max-w-3xl w-full text-center space-y-12">

          {/* Success Message */}
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center p-4 bg-brand-primary/10 rounded-full mb-4">
              <svg className="w-12 h-12 text-brand-primary" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5l-4-4 1.41-1.41L10 13.67l6.59-6.59L18 8.5l-8 8z" clipRule="evenodd"/>
              </svg>
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-none text-brand-text">
              Interview Complete!
            </h1>
            <p className="text-xl text-brand-muted max-w-xl mx-auto leading-relaxed">
              Thank you for participating in this session. Your responses have been successfully submitted for review.
            </p>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="p-8 rounded-xl bg-brand-surface border border-brand-border">
              <h3 className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-4">
                Current Status
              </h3>
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-primary animate-pulse" />
                <span className="font-bold text-brand-text">Review Phase Initiated</span>
              </div>
              <p className="mt-3 text-sm text-brand-muted leading-relaxed">
                Our platform is now processing your data and synchronizing responses with our competency framework.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-brand-surface border border-brand-border">
              <h3 className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-4">
                Estimated Timeline
              </h3>
              <div className="flex items-center gap-3">
                <span className="text-brand-primary text-xl">⏱</span>
                <span className="font-bold text-brand-text">48 - 72 Hours</span>
              </div>
              <p className="mt-3 text-sm text-brand-muted leading-relaxed">
                The talent acquisition team typically completes its assessment within three business days.
              </p>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="mt-16 bg-brand-surface border border-brand-border rounded-2xl p-12 text-left relative overflow-hidden shadow-sm">
            <div className="max-w-lg relative z-10">
              <h2 className="text-xl font-bold text-brand-text mb-8">What happens next?</h2>
              <ul className="space-y-8">
                <li className="flex gap-5">
                  <span className="text-brand-secondary font-black text-xl italic">01</span>
                  <div>
                    <p className="font-bold text-brand-text">Transcript Generation</p>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      A high-fidelity digital record of your interview is being generated for the hiring committee.
                    </p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <span className="text-brand-secondary font-black text-xl italic">02</span>
                  <div>
                    <p className="font-bold text-brand-text">Scorecard Finalization</p>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      Technical and soft skill metrics are being compiled based on role-specific requirements.
                    </p>
                  </div>
                </li>
                <li className="flex gap-5">
                  <span className="text-brand-secondary font-black text-xl italic">03</span>
                  <div>
                    <p className="font-bold text-brand-text">Direct Outreach</p>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      A member of our recruitment team will contact you directly via your registered email.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8">
            <button
              onClick={() => navigate('/')}
              className="w-full md:w-auto px-12 py-4 bg-brand-primary text-brand-bg font-bold rounded-lg transition-all hover:bg-brand-secondary hover:text-brand-text shadow-md active:scale-95 text-center cursor-pointer"
            >
              Back to Home
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-brand-surface border-t border-brand-border">
        <div className="flex flex-col items-center justify-center px-12 py-8 w-full max-w-screen-xl mx-auto gap-1">
          <span className="font-bold text-brand-primary">Prescreener</span>
          <p className="text-xs text-brand-muted text-center">© 2026 Prescreener. Developed by Sanjana Jaiswal. All rights reserved.</p>
        </div>
      </footer>

    </div>
  )
}