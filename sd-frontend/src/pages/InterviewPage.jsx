import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID
const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY

const ROLE_PROMPTS = {
    'AI/ML Engineer': `You are conducting a technical screening interview for an AI/ML Engineer role. Focus on:
- Machine learning algorithms (regression, classification, clustering)
- Deep learning frameworks (TensorFlow, PyTorch)
- Model training, evaluation, and deployment
- Python, NumPy, Pandas, Scikit-learn
- MLOps and model monitoring
- Real-world ML problem-solving`,

    'Data Scientist': `You are conducting a technical screening interview for a Data Scientist role. Focus on:
- Statistical analysis and hypothesis testing
- Data wrangling and EDA
- Python/R programming
- SQL and database querying
- Data visualization (Matplotlib, Seaborn, Tableau)
- Business insight communication`,

    'Backend Engineer': `You are conducting a technical screening interview for a Backend Engineer role. Focus on:
- REST API design and development
- Databases (SQL and NoSQL)
- System design and scalability
- Server-side languages (Python, Node.js, Java, Go)
- Authentication and security
- Microservices and cloud infrastructure`,

    'Frontend Engineer': `You are conducting a technical screening interview for a Frontend Engineer role. Focus on:
- HTML, CSS, JavaScript fundamentals
- React, Vue, or Angular frameworks
- State management (Redux, Zustand)
- Performance optimization
- Responsive design and accessibility
- Browser APIs and tooling`,

    'Full Stack Engineer': `You are conducting a technical screening interview for a Full Stack Engineer role. Focus on:
- Frontend and backend development
- REST API design
- Database design
- Authentication flows
- Deployment and DevOps basics
- System architecture`,
}

export default function InterviewPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const role = location.state?.role || 'AI/ML Engineer'
    const vapiRef = useRef(null)
    const [status, setStatus] = useState('Connecting...')
    const [isSpeaking, setIsSpeaking] = useState(false)
    const [transcript, setTranscript] = useState([])
    const [timer, setTimer] = useState(0)
    const timerRef = useRef(null)
    const transcriptEndRef = useRef(null)
    let vapiInstance = null

    useEffect(() => {
        const init = async () => {
            const mod = await import('@vapi-ai/web')
            const VapiClass = mod.default?.default || mod.default || mod.Vapi
            const vapi = new VapiClass(VAPI_PUBLIC_KEY)
            vapiRef.current = vapi
            vapiInstance = vapi

            vapi.on('call-start', () => {
                setStatus('Connected')
                timerRef.current = setInterval(() => {
                    setTimer((t) => t + 1)
                }, 1000)
            })

            vapi.on('call-end', () => {
                setStatus('Ended')
                clearInterval(timerRef.current)
                setTimeout(() => navigate('/thankyou'), 2000)
            })

            vapi.on('speech-start', () => setIsSpeaking(true))
            vapi.on('speech-end', () => setIsSpeaking(false))

            vapi.on('message', (msg) => {
                if (msg.type === 'transcript' && msg.transcriptType === 'final') {
                    setTranscript((prev) => [
                        ...prev,
                        { role: msg.role, text: msg.transcript },
                    ])
                }
            })

            vapi.on('error', (e) => {
                setStatus('Error: ' + (e?.message || 'Unknown error'))
            })

            const rolePrompt = ROLE_PROMPTS[role] || ROLE_PROMPTS['AI/ML Engineer']

            vapi.start(ASSISTANT_ID, {
                variableValues: {
                    role: role
                }
            })
        }

        let started = false
        if (!started) {
            started = true
            init()
        }

        return () => {
            clearInterval(timerRef.current)
            if (vapiInstance) {
                vapiInstance.stop()
                vapiInstance = null
            }
        }
    }, [])

    useEffect(() => {
        transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [transcript])

    const formatTime = (s) => {
        const h = Math.floor(s / 3600).toString().padStart(2, '0')
        const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0')
        const sec = (s % 60).toString().padStart(2, '0')
        return `${h}:${m}:${sec}`
    }

    const handleStop = async () => {
        try {
            if (vapiInstance) {
                await vapiInstance.stop()
            }
            navigate('/thankyou')
        } catch (err) {
            console.error('Stop error:', err)
            navigate('/thankyou')
        }
    }

    return (
        <div className="bg-brand-bg text-brand-text font-sans antialiased min-h-screen flex flex-col">

            {/* Header */}
            <header className="bg-brand-surface border-b border-brand-border top-0 sticky z-50">
                <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-xl mx-auto">
                    <span className="text-xl font-bold tracking-tight text-brand-primary">
                        Prescreener
                    </span>
                    <span className="text-xs font-bold text-brand-muted uppercase tracking-widest">
                        Session in Progress
                    </span>
                </div>
            </header>

            {/* Main Grid */}
            <main className="max-w-screen-xl mx-auto px-8 py-10 grid grid-cols-12 gap-10 flex-grow">

                {/* Left Sidebar */}
                <aside className="col-span-12 lg:col-span-3 flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                            Active Session
                        </span>
                        <h1 className="text-2xl font-bold tracking-tight text-brand-text">
                            {role}
                        </h1>
                    </div>

                    {/* Session Info */}
                    <div className="bg-brand-surface border border-brand-border rounded-xl p-5 flex flex-col gap-5">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                                    Status
                                </span>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className={`w-2 h-2 rounded-full ${status === 'Connected' ? 'bg-brand-primary' : 'bg-brand-muted'}`} />
                                    <span className={`text-xs font-bold ${status === 'Connected' ? 'text-brand-primary' : 'text-brand-muted'}`}>
                                        {status}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                                    Duration
                                </span>
                                <span className="text-xs font-mono font-bold text-brand-text">
                                    {formatTime(timer)}
                                </span>
                            </div>
                        </div>

                        <div className="h-px bg-brand-border" />

                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-brand-muted text-lg">🎙</span>
                                    <span className="text-xs font-medium text-brand-muted">Audio Stream</span>
                                </div>
                                <span className="text-xs font-bold text-brand-primary bg-brand-primary/10 border border-brand-primary/20 px-2 py-0.5 rounded-full">
                                    Stable
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-brand-muted text-lg">🔊</span>
                                    <span className="text-xs font-medium text-brand-muted">Voice Processing</span>
                                </div>
                                <span className="text-xs font-bold text-brand-primary bg-brand-primary/10 border border-brand-primary/20 px-2 py-0.5 rounded-full">
                                    Optimal
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* AI Observer */}
                    <div className="bg-brand-surface border border-brand-border rounded-xl p-4 flex items-center gap-4 shadow-md">
                        <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center">
                            <span className="text-brand-primary text-xl">🧠</span>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-brand-text">AI Observer Active</p>
                            <p className="text-xs text-brand-muted">Analyzing competencies...</p>
                        </div>
                    </div>
                </aside>

                {/* Center: Transcript */}
                <section className="col-span-12 lg:col-span-6 flex flex-col gap-6 h-[700px]">
                    <div className="flex items-center justify-between border-b border-brand-border pb-4">
                        <h2 className="text-xl font-bold text-brand-text">Live Transcript</h2>
                        <div className={`flex items-center gap-3 px-3 py-1.5 rounded-full border ${isSpeaking ? 'bg-brand-primary/10 border-brand-primary/20' : 'bg-brand-surface border-brand-border'}`}>
                            <div className="flex gap-0.5 h-3 items-center">
                                {[0.1, 0.2, 0.3, 0.4].map((delay, i) => (
                                    <div
                                        key={i}
                                        className={`w-0.5 rounded-full ${isSpeaking ? 'bg-brand-primary animate-pulse' : 'bg-brand-muted/30'}`}
                                        style={{ height: i % 2 === 0 ? '8px' : '12px', animationDelay: `${delay}s` }}
                                    />
                                ))}
                            </div>
                            <span className={`text-xs font-bold tracking-wider uppercase ${isSpeaking ? 'text-brand-primary' : 'text-brand-muted'}`}>
                                {isSpeaking ? 'Speaking' : 'Listening'}
                            </span>
                        </div>
                    </div>

                    {/* Transcript Messages */}
                    <div className="flex-1 overflow-y-auto space-y-6 pr-2">
                        {transcript.length === 0 && (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-sm text-brand-muted">
                                    Transcript will appear here once the interview begins...
                                </p>
                            </div>
                        )}
                        {transcript.map((t, i) => (
                            t.role === 'assistant' ? (
                                <div key={i} className="max-w-3xl mx-auto text-center space-y-2">
                                    <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
                                        Interviewer AI
                                    </span>
                                    <p className="text-lg font-medium leading-relaxed text-brand-text">
                                        {t.text}
                                    </p>
                                </div>
                            ) : (
                                <div key={i} className="w-full space-y-3">
                                    <div className="flex items-center justify-between px-2">
                                        <span className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                                            Candidate
                                        </span>
                                        <span className="text-xs font-bold text-brand-secondary animate-pulse uppercase">
                                            Live
                                        </span>
                                    </div>
                                    <div className="bg-brand-surface/40 p-6 rounded-2xl border border-brand-border">
                                        <p className="text-base leading-relaxed text-brand-text">
                                            {t.text}
                                        </p>
                                    </div>
                                </div>
                            )
                        ))}
                        <div ref={transcriptEndRef} />
                    </div>

                    {/* End Button */}
                    <div className="flex justify-center pt-6">
                        <button
                            onClick={handleStop}
                            className="px-8 py-3.5 rounded-full bg-brand-secondary text-brand-text font-bold shadow-lg hover:bg-brand-secondary/85 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                        >
                            <span>📵</span>
                            End Interview
                        </button>
                    </div>
                </section>

                {/* Right Sidebar */}
                <aside className="col-span-12 lg:col-span-3 flex flex-col gap-6">

                    {/* Audio Visualization */}
                    <div className="relative bg-brand-surface rounded-2xl border border-brand-border aspect-square flex items-center justify-center overflow-hidden shadow-md">
                        {isSpeaking && (
                            <>
                                <div className="absolute w-48 h-48 border border-brand-primary rounded-full opacity-10 animate-ping" />
                                <div className="absolute w-48 h-48 border border-brand-primary rounded-full opacity-10 animate-ping" style={{ animationDelay: '0.5s' }} />
                            </>
                        )}
                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <div className="w-20 h-20 bg-brand-primary rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-brand-bg text-4xl">🎙</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                                <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">
                                    Voice Mode Active
                                </span>
                                <div className="flex gap-1 h-4 items-end">
                                    {[2, 4, 3, 4, 2].map((h, i) => (
                                        <div
                                            key={i}
                                            className={`w-1 rounded-full animate-pulse ${isSpeaking ? 'bg-brand-primary' : 'bg-brand-muted/30'}`}
                                            style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s` }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Live Insights */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                            Live Insights
                        </h3>
                        <div className="space-y-3">
                            <div className="p-4 bg-brand-surface border-l-4 border-brand-primary border border-brand-border rounded-xl shadow-md">
                                <p className="text-xs font-bold text-brand-primary mb-1 uppercase tracking-tighter">
                                    Observation
                                </p>
                                <p className="text-sm font-medium text-brand-text leading-snug">
                                    AI is actively analyzing candidate responses.
                                </p>
                            </div>
                            <div className="p-4 bg-brand-surface/40 border border-brand-border rounded-xl">
                                <p className="text-xs font-bold text-brand-muted mb-1 uppercase tracking-tighter">
                                    Sentiment
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="flex-1 h-1.5 bg-brand-bg rounded-full overflow-hidden">
                                        <div className="h-full bg-brand-primary w-4/5" />
                                    </div>
                                    <span className="text-xs font-bold text-brand-text">80%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Note */}
                    <div className="mt-auto bg-brand-surface/60 border border-brand-border p-5 rounded-2xl flex flex-col items-center text-center gap-3">
                        <span className="text-2xl">✨</span>
                        <p className="text-xs font-medium text-brand-muted">
                            Generating live summary for post-interview scorecard.
                        </p>
                    </div>
                </aside>

            </main>

            {/* Footer */}
            <footer className="bg-brand-surface border-t border-brand-border mt-12">
                <div className="flex flex-col items-center justify-center px-12 py-8 w-full max-w-screen-xl mx-auto gap-1">
                    <span className="font-bold text-brand-primary text-sm">Prescreener</span>
                    <span className="text-xs text-brand-muted text-center">© 2026 Prescreener. Developed by Sanjana Jaiswal. All rights reserved.</span>
                </div>
            </footer>

        </div>
    )
}