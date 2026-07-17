import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TwitterIcon as Twitter, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from '../components/ui/BrandIcons'
import { usePlatformData } from '../hooks/usePlatformData'
import { MetricGrid } from '../components/metrics/MetricGrid'
import { LineChart } from '../components/charts/LineChart'
import { BarChart } from '../components/charts/BarChart'
import { PostCard } from '../components/posts/PostCard'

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

  const dateLabels = twitterData.series.map((d) => d.date)

  const followerDatasets = [
    {
      label: 'Twitter / X',
      data: twitterData.series.map((d) => d.followers),
      borderColor: '#1DA1F2',
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5
    },
    {
      label: 'Instagram',
      data: instagramData.series.map((d) => d.followers),
      borderColor: '#E1306C',
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5
    },
    {
      label: 'LinkedIn',
      data: linkedinData.series.map((d) => d.followers),
      borderColor: '#0077B5',
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5
    }
  ]

  const erDatasets = [
    {
      label: 'Twitter / X',
      data: twitterData.series.map((d) => d.engagementRate),
      borderColor: '#1DA1F2',
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5
    },
    {
      label: 'Instagram',
      data: instagramData.series.map((d) => d.engagementRate),
      borderColor: '#E1306C',
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5
    },
    {
      label: 'LinkedIn',
      data: linkedinData.series.map((d) => d.engagementRate),
      borderColor: '#0077B5',
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5
    }
  ]

  const impressionsDatasets = [
    {
      label: 'Twitter / X',
      data: twitterData.series.map((d) => d.impressions),
      backgroundColor: '#1DA1F2',
      borderRadius: 4
    },
    {
      label: 'Instagram',
      data: instagramData.series.map((d) => d.impressions),
      backgroundColor: '#E1306C',
      borderRadius: 4
    },
    {
      label: 'LinkedIn',
      data: linkedinData.series.map((d) => d.impressions),
      backgroundColor: '#0077B5',
      borderRadius: 4
    }
  ]

  const getTopPost = (posts) => {
    return [...posts].sort((a, b) => b.likes - a.likes)[0]
  }

  const topPosts = [
    { platform: 'twitter', post: getTopPost(twitterData.posts), icon: Twitter, link: '/twitter' },
    { platform: 'instagram', post: getTopPost(instagramData.posts), icon: Instagram, link: '/instagram' },
    { platform: 'linkedin', post: getTopPost(linkedinData.posts), icon: Linkedin, link: '/linkedin' }
  ]

  return (
    <div className="space-y-10">
      {/* Twitter Summary Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Twitter className="w-5 h-5 text-brand-twitter" />
          <h2 className="text-base font-semibold tracking-tight font-sans">Twitter / X Performance</h2>
        </div>
        <MetricGrid summary={twitterData.summary} platformColor="#1DA1F2" />
      </section>

      {/* Instagram Summary Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Instagram className="w-5 h-5 text-brand-instagram" />
          <h2 className="text-base font-semibold tracking-tight font-sans">Instagram Performance</h2>
        </div>
        <MetricGrid summary={instagramData.summary} platformColor="#E1306C" />
      </section>

      {/* LinkedIn Summary Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Linkedin className="w-5 h-5 text-brand-linkedin" />
          <h2 className="text-base font-semibold tracking-tight font-sans">LinkedIn Performance</h2>
        </div>
        <MetricGrid summary={linkedinData.summary} platformColor="#0077B5" />
      </section>

      {/* Cross-Platform Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl border bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
          <h3 className="text-sm font-semibold tracking-tight mb-4 font-sans text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Follower Growth comparison
          </h3>
          <LineChart labels={dateLabels} datasets={followerDatasets} />
        </div>
        <div className="p-5 rounded-xl border bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
          <h3 className="text-sm font-semibold tracking-tight mb-4 font-sans text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Engagement Rate Trend Comparison
          </h3>
          <LineChart labels={dateLabels} datasets={erDatasets} />
        </div>
        <div className="p-5 rounded-xl border lg:col-span-2 bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
          <h3 className="text-sm font-semibold tracking-tight mb-4 font-sans text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Impressions Comparison by Platform
          </h3>
          <BarChart labels={dateLabels} datasets={impressionsDatasets} />
        </div>
      </section>

      {/* Top Posts Preview */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight font-sans">
          Top Performing Posts Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topPosts.map(({ platform, post, icon: PlatformIcon, link }) => (
            <div key={platform} className="relative flex flex-col group">
              <PostCard post={post} showBadge={false} />
              <div className="mt-3 flex items-center justify-end">
                <Link
                  to={link}
                  className="inline-flex items-center gap-1 text-xs font-semibold hover:opacity-85 transition-opacity duration-150"
                  style={{ color: platform === 'twitter' ? '#1DA1F2' : platform === 'instagram' ? '#E1306C' : '#0077B5' }}
                >
                  <span>View all {platform} posts</span>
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
