const colors = {
  strong_yes: 'bg-brand-primary/20 border border-brand-primary/40 text-brand-primary',
  yes: 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary/90',
  no: 'bg-brand-secondary/10 border border-brand-secondary/30 text-brand-secondary',
  strong_no: 'bg-rose-950/40 border border-rose-500/30 text-rose-400',
  pending: 'bg-brand-surface border border-brand-muted/20 text-brand-muted',
}

export default function VerdictBadge({ verdict }) {
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border ${colors[verdict] || 'bg-brand-surface border-brand-border text-brand-muted'}`}>
      {verdict?.replace('_', ' ')}
    </span>
  )
}