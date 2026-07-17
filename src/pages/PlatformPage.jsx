import { usePlatformData } from '../hooks/usePlatformData'
import { MetricGrid } from '../components/metrics/MetricGrid'
import { LineChart } from '../components/charts/LineChart'
import { AreaChart } from '../components/charts/AreaChart'
import { DoughnutChart } from '../components/charts/DoughnutChart'
import { BarChart } from '../components/charts/BarChart'
import { PostGrid } from '../components/posts/PostGrid'
import { TwitterIcon as Twitter, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from '../components/ui/BrandIcons'

const iconMap = { twitter: Twitter, instagram: Instagram, linkedin: Linkedin }

const bestPostingTimesData = [12, 18, 15, 8, 35, 48, 62, 54, 75, 92, 80, 45]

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
  const doughnutData = posts.reduce(
    (acc, p) => [acc[0] + p.likes, acc[1] + p.comments, acc[2] + p.shares, acc[3] + (p.saves || 0)],
    [0, 0, 0, 0]
  )

  const chartCards = [
    { title: 'Follower Growth Over Time', content: <LineChart series={series} color={config.color} /> },
    { title: 'Impressions vs Reach', content: <AreaChart series={series} color={config.color} /> },
    { title: 'Engagement Breakdown', content: <DoughnutChart data={doughnutData} /> },
    { title: 'Best Posting Times', content: <BarChart data={bestPostingTimesData} color={config.color} /> },
  ]

  return (
    <div className="space-y-6">
      <div
        className="h-[120px] rounded-xl flex items-center justify-between px-6 transition-all duration-300 shimmer animate-fade-in-up"
        style={{
          background: `linear-gradient(135deg, ${config.color}20 0%, transparent 60%)`,
          border: `1px solid ${config.color}25`,
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shadow-lg transition-transform duration-300 hover:scale-110"
            style={{ backgroundColor: config.color, boxShadow: `0 4px 20px ${config.color}40` }}
          >
            {PlatformIcon && <PlatformIcon className="w-6 h-6" />}
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">{config.name}</h2>
            <span className="text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary">
              {config.handle}
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold font-mono">
            {new Intl.NumberFormat().format(summary.followers)}
          </span>
          <span className="text-xs font-semibold text-light-textSecondary dark:text-dark-textSecondary block uppercase">
            Total Followers
          </span>
        </div>
      </div>

      <MetricGrid summary={summary} platformColor={config.color} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {chartCards.map((card, i) => (
          <div
            key={card.title}
            className="p-5 rounded-xl border shimmer transition-all duration-300 hover:shadow-lg bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-sm border-light-border dark:border-dark-border animate-fade-in-up"
            style={{ animationDelay: `${200 + i * 100}ms` }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = config.color + '40'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = ''}
          >
            <h3 className="text-sm font-semibold tracking-tight mb-4 text-light-textSecondary dark:text-dark-textSecondary uppercase">
              {card.title}
            </h3>
            {card.content}
          </div>
        ))}
      </div>

      <PostGrid posts={posts} platformColor={config.color} />
    </div>
  )
}
