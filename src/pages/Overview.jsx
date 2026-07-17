import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TwitterIcon as Twitter, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from '../components/ui/BrandIcons'
import { usePlatformData } from '../hooks/usePlatformData'
import { MetricGrid } from '../components/metrics/MetricGrid'
import { LineChart } from '../components/charts/LineChart'
import { BarChart } from '../components/charts/BarChart'
import { PostCard } from '../components/posts/PostCard'

const platforms = [
  { id: 'twitter', icon: Twitter, color: '#1DA1F2', label: 'Twitter / X Performance', link: '/twitter' },
  { id: 'instagram', icon: Instagram, color: '#E1306C', label: 'Instagram Performance', link: '/instagram' },
  { id: 'linkedin', icon: Linkedin, color: '#0077B5', label: 'LinkedIn Performance', link: '/linkedin' },
]

export function Overview() {
  const twitterData = usePlatformData('twitter')
  const instagramData = usePlatformData('instagram')
  const linkedinData = usePlatformData('linkedin')

  if (!twitterData || !instagramData || !linkedinData) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Loading analytics data...</span>
      </div>
    )
  }

  const dataMap = { twitter: twitterData, instagram: instagramData, linkedin: linkedinData }
  const dateLabels = twitterData.series.map((d) => d.date)

  const makeDatasets = (field) =>
    platforms.map((p) => ({
      label: p.label.split(' ')[0],
      data: dataMap[p.id].series.map((d) => d[field]),
      borderColor: p.color,
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5,
    }))

  const impressionsDatasets = platforms.map((p) => ({
    label: p.label.split(' ')[0],
    data: dataMap[p.id].series.map((d) => d.impressions),
    backgroundColor: p.color,
    borderRadius: 4,
  }))

  const charts = [
    { title: 'Follower Growth Comparison', component: <LineChart labels={dateLabels} datasets={makeDatasets('followers')} />, span: false },
    { title: 'Engagement Rate Trend', component: <LineChart labels={dateLabels} datasets={makeDatasets('engagementRate')} />, span: false },
    { title: 'Impressions Comparison by Platform', component: <BarChart labels={dateLabels} datasets={impressionsDatasets} />, span: true },
  ]

  const topPosts = platforms.map((p) => ({
    ...p,
    post: [...dataMap[p.id].posts].sort((a, b) => b.likes - a.likes)[0],
  }))

  return (
    <div className="space-y-10">
      {platforms.map((p, i) => {
        const Icon = p.icon
        return (
          <section key={p.id} className="space-y-3 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="flex items-center gap-2">
              <Icon className="w-5 h-5" style={{ color: p.color }} />
              <h2 className="text-base font-semibold tracking-tight">{p.label}</h2>
            </div>
            <MetricGrid summary={dataMap[p.id].summary} platformColor={p.color} />
          </section>
        )
      })}

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {charts.map((chart, i) => (
          <div
            key={chart.title}
            className={`p-5 rounded-xl border shimmer transition-all duration-300 hover:shadow-lg bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-sm border-light-border dark:border-dark-border animate-fade-in-up ${
              chart.span ? 'lg:col-span-2' : ''
            }`}
            style={{ animationDelay: `${300 + i * 100}ms` }}
          >
            <h3 className="text-sm font-semibold tracking-tight mb-4 text-light-textSecondary dark:text-dark-textSecondary uppercase">
              {chart.title}
            </h3>
            {chart.component}
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          Top Performing Posts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topPosts.map(({ id, post, link, color }, i) => (
            <div key={id} className="relative flex flex-col animate-fade-in-up" style={{ animationDelay: `${600 + i * 80}ms` }}>
              <PostCard post={post} showBadge={false} index={i} />
              <div className="mt-3 flex items-center justify-end">
                <Link
                  to={link}
                  className="inline-flex items-center gap-1 text-xs font-semibold transition-all duration-200 hover:gap-2"
                  style={{ color }}
                >
                  <span>View all {id} posts</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
