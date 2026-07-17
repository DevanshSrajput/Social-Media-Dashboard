import { Users, Activity, Eye, Target } from 'lucide-react'
import { MetricCard } from './MetricCard'

export function MetricGrid({ summary, platformColor }) {
  if (!summary) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <MetricCard
        label="Followers"
        value={summary.followers}
        delta={summary.followerDelta}
        icon={Users}
        platformColor={platformColor}
      />
      <MetricCard
        label="Engagement Rate"
        value={summary.engagementRate}
        delta={summary.engagementDelta}
        icon={Activity}
        isPercent={true}
        platformColor={platformColor}
      />
      <MetricCard
        label="Impressions"
        value={summary.impressions}
        delta={summary.impressionsDelta}
        icon={Eye}
        platformColor={platformColor}
      />
      <MetricCard
        label="Reach"
        value={summary.reach}
        delta={summary.reachDelta}
        icon={Target}
        platformColor={platformColor}
      />
    </div>
  )
}
