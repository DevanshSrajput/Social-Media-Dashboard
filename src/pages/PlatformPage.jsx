import { usePlatformData } from '../hooks/usePlatformData'
import { MetricGrid } from '../components/metrics/MetricGrid'
import { LineChart } from '../components/charts/LineChart'
import { AreaChart } from '../components/charts/AreaChart'
import { DoughnutChart } from '../components/charts/DoughnutChart'
import { BarChart } from '../components/charts/BarChart'
import { PostGrid } from '../components/posts/PostGrid'
import { TwitterIcon as Twitter, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from '../components/ui/BrandIcons'

const iconMap = {
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin
}

export function PlatformPage({ platform }) {
  const data = usePlatformData(platform)

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Loading platform data...</span>
      </div>
    )
  }

  const { summary, series, posts, platform: config } = data
  const PlatformIcon = iconMap[platform]

  // Calculate sum of engagement metrics for doughnut chart
  const likesSum = posts.reduce((sum, p) => sum + p.likes, 0)
  const commentsSum = posts.reduce((sum, p) => sum + p.comments, 0)
  const sharesSum = posts.reduce((sum, p) => sum + p.shares, 0)
  const savesSum = posts.reduce((sum, p) => sum + (p.saves || 0), 0)
  const doughnutData = [likesSum, commentsSum, sharesSum, savesSum]

  // Best posting times mock data
  const bestPostingTimesData = [12, 18, 15, 8, 35, 48, 62, 54, 75, 92, 80, 45]

  return (
    <div className="space-y-6">
      {/* Platform Header */}
      <div
        className="h-[120px] rounded-xl flex items-center justify-between px-6 transition-all duration-200"
        style={{
          background: `linear-gradient(135deg, ${config.color}25 0%, transparent 80%)`,
          border: `1px solid ${config.color}33`
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
            style={{ backgroundColor: config.color }}
          >
            {PlatformIcon && <PlatformIcon className="w-6 h-6" />}
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight font-sans text-light-textPrimary dark:text-dark-textPrimary">
              {config.name}
            </h2>
            <span className="text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary font-sans">
              {config.handle}
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold font-mono text-light-textPrimary dark:text-dark-textPrimary">
            {new Intl.NumberFormat().format(summary.followers)}
          </span>
          <span className="text-xs font-semibold text-light-textSecondary dark:text-dark-textSecondary block font-sans uppercase">
            Total Followers
          </span>
        </div>
      </div>

      {/* Summary Metrics */}
      <MetricGrid summary={summary} platformColor={config.color} />

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="p-5 rounded-xl border bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
          <h3 className="text-sm font-semibold tracking-tight mb-4 font-sans text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Follower Growth Over Time
          </h3>
          <LineChart series={series} color={config.color} />
        </div>

        <div className="p-5 rounded-xl border bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
          <h3 className="text-sm font-semibold tracking-tight mb-4 font-sans text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Impressions vs Reach
          </h3>
          <AreaChart series={series} color={config.color} />
        </div>

        <div className="p-5 rounded-xl border bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
          <h3 className="text-sm font-semibold tracking-tight mb-4 font-sans text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Engagement Breakdown
          </h3>
          <DoughnutChart data={doughnutData} />
        </div>

        <div className="p-5 rounded-xl border bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
          <h3 className="text-sm font-semibold tracking-tight mb-4 font-sans text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Best Posting Times (Engagement vs Hour)
          </h3>
          <BarChart data={bestPostingTimesData} color={config.color} />
        </div>
      </div>

      {/* Posts Section */}
      <PostGrid posts={posts} platformColor={config.color} />
    </div>
  )
}
