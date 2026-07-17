import { Users, Activity, Eye, Target } from 'lucide-react'
import { MetricCard } from './MetricCard'

const metrics = [
  { key: 'followers', label: 'Followers', delta: 'followerDelta', icon: Users },
  { key: 'engagementRate', label: 'Engagement Rate', delta: 'engagementDelta', icon: Activity, isPercent: true },
  { key: 'impressions', label: 'Impressions', delta: 'impressionsDelta', icon: Eye },
  { key: 'reach', label: 'Reach', delta: 'reachDelta', icon: Target },
]

export function MetricGrid({ summary, platformColor }) {
  if (!summary) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((m, i) => (
        <MetricCard
          key={m.key}
          label={m.label}
          value={summary[m.key]}
          delta={summary[m.delta]}
          icon={m.icon}
          isPercent={m.isPercent}
          platformColor={platformColor}
          delay={i * 80}
        />
      ))}
    </div>
  )
}
