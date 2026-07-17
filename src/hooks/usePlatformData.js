import { useApp } from '../context/AppContext'
import { twitter, instagram, linkedin } from '../data'

const dataMap = { twitter, instagram, linkedin }

export function usePlatformData(platform) {
  const { timeRange } = useApp()
  const data = dataMap[platform]

  if (!data) return null

  return {
    summary: data.summary,
    series: data.series[timeRange],
    posts: data.posts,
    platform: data.config
  }
}
