function generateSeries(days, baseFollowers) {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    return {
      date: date.toISOString().split('T')[0],
      followers: baseFollowers + Math.floor(Math.random() * 30 * i),
      impressions: 4000 + Math.floor(Math.random() * 3000),
      reach: 3000 + Math.floor(Math.random() * 2000),
      likes: 100 + Math.floor(Math.random() * 200),
      comments: 15 + Math.floor(Math.random() * 50),
      shares: 8 + Math.floor(Math.random() * 40),
      engagementRate: parseFloat((5.0 + Math.random() * 3).toFixed(2))
    }
  })
}

export const config = {
  id: 'linkedin',
  name: 'LinkedIn',
  handle: 'Your Name',
  color: '#0077B5',
  icon: 'Linkedin',
  gradient: 'rgba(0, 119, 181, 0.15)'
}

export const summary = {
  followers: 8430,
  followerDelta: 12.1,
  engagementRate: 6.4,
  engagementDelta: 1.8,
  impressions: 145000,
  impressionsDelta: 22.4,
  reach: 98000,
  reachDelta: 18.2
}

export const series = {
  '7d': generateSeries(7, 8000),
  '30d': generateSeries(30, 7500),
  '90d': generateSeries(90, 6800)
}

export const posts = Array.from({ length: 6 }, (_, i) => ({
  id: `li-${i}`,
  platform: 'linkedin',
  date: '2024-01-' + String(15 - i).padStart(2, '0'),
  caption: [
    'Honored to be named one of the top tech voices of 2024! 🏆',
    'We are hiring! Join our rapidly growing engineering team 🚀',
    '3 core leadership principles that helped us scale to 10k users 💼',
    'Why developer experience is the secret metric you need to track 💻',
    'Celebrating our company work anniversary. What a journey it has been! 🎉',
    'Thank you to my mentors who made my career transition possible 🤝'
  ][i],
  thumbnailColor: '#1A3A5C',
  likes: 1200 - i * 120,
  comments: 85 - i * 8,
  shares: 45 - i * 4,
  saves: 95 - i * 8,
  impressions: 12500 - i * 900,
  reach: 8900 - i * 600
}))
