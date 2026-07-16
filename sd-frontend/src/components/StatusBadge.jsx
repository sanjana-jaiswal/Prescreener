const colors = {
  scheduled: 'bg-brand-surface border border-brand-muted/20 text-brand-muted',
  in_progress: 'bg-brand-primary/10 border border-brand-primary/30 text-brand-primary',
  completed: 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-400',
  failed: 'bg-brand-secondary/10 border border-brand-secondary/30 text-brand-secondary',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border ${colors[status] || 'bg-brand-surface border-brand-border text-brand-muted'}`}>
      {status?.replace('_', ' ')}
    </span>
  )
}