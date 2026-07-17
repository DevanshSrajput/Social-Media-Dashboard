function generateSeries(days, baseFollowers) {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    return {
      date: date.toISOString().split('T')[0],
      followers: baseFollowers + Math.floor(Math.random() * 50 * i),
      impressions: 8000 + Math.floor(Math.random() * 4000),
      reach: 5500 + Math.floor(Math.random() * 3000),
      likes: 200 + Math.floor(Math.random() * 300),
      comments: 20 + Math.floor(Math.random() * 80),
      shares: 10 + Math.floor(Math.random() * 50),
      engagementRate: parseFloat((2.5 + Math.random() * 3).toFixed(2))
    }
  })
}

export const config = {
  id: 'twitter',
  name: 'Twitter / X',
  handle: '@twitterhandle',
  color: '#1DA1F2',
  icon: 'Twitter',
  gradient: 'rgba(29, 161, 242, 0.15)'
}

export const summary = {
  followers: 12540,
  followerDelta: 4.2,
  engagementRate: 3.8,
  engagementDelta: -0.3,
  impressions: 284000,
  impressionsDelta: 11.5,
  reach: 196000,
  reachDelta: 8.9
}

export const series = {
  '7d': generateSeries(7, 12000),
  '30d': generateSeries(30, 11200),
  '90d': generateSeries(90, 9800)
}

export const posts = Array.from({ length: 6 }, (_, i) => ({
  id: `tw-${i}`,
  platform: 'twitter',
  date: '2024-01-' + String(15 - i).padStart(2, '0'),
  caption: [
    'Excited to share our latest product update! 🚀',
    'What a week! Here are 5 things we learned...',
    'Big announcement coming tomorrow. Stay tuned 👀',
    'Behind the scenes of our team offsite ✨',
    'Thread: How we scaled to 10k users in 30 days 🧵',
    'Thank you for 10K followers! You make this worth it ❤️'
  ][i],
  thumbnailColor: '#1A3A5C',
  likes: 2400 - i * 200,
  comments: 142 - i * 10,
  shares: 89 - i * 8,
  saves: 34 - i * 3,
  impressions: 18500 - i * 1200,
  reach: 14200 - i * 900
}))
