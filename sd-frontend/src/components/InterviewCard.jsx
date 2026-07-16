import { useNavigate } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import VerdictBadge from './VerdictBadge'

export default function InterviewCard({ interview }) {
  const navigate = useNavigate()

  return (
    <tr
      className="hover:bg-brand-surfaceLight cursor-pointer transition border-b border-brand-border"
      onClick={() => navigate(`/hr/interview/${interview.id}`)}
    >
      <td className="px-6 py-4 text-sm font-semibold text-brand-text">
        {interview.candidate.full_name}
      </td>
      <td className="px-6 py-4 text-sm text-brand-muted">
        {interview.candidate.email}
      </td>
      <td className="px-6 py-4 text-sm text-brand-muted">
        {interview.candidate.role}
      </td>
      <td className="px-6 py-4">
        <StatusBadge status={interview.status} />
      </td>
      <td className="px-6 py-4">
        <VerdictBadge verdict={interview.verdict} />
      </td>
      <td className="px-6 py-4 text-sm font-bold text-brand-primary">
        {interview.score !== null ? `${interview.score}%` : '—'}
      </td>
      <td className="px-6 py-4 text-sm text-brand-muted">
        {new Date(interview.created_at).toLocaleDateString()}
      </td>
    </tr>
  )
}