function generateSeries(days, baseFollowers) {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    return {
      date: date.toISOString().split('T')[0],
      followers: baseFollowers + Math.floor(Math.random() * 80 * i),
      impressions: 25000 + Math.floor(Math.random() * 12000),
      reach: 15000 + Math.floor(Math.random() * 8000),
      likes: 800 + Math.floor(Math.random() * 1000),
      comments: 80 + Math.floor(Math.random() * 300),
      shares: 60 + Math.floor(Math.random() * 200),
      engagementRate: parseFloat((4.0 + Math.random() * 4).toFixed(2))
    }
  })
}

export const config = {
  id: 'instagram',
  name: 'Instagram',
  handle: '@instahandle',
  color: '#E1306C',
  icon: 'Instagram',
  gradient: 'rgba(225, 48, 108, 0.15)'
}

export const summary = {
  followers: 45210,
  followerDelta: 8.5,
  engagementRate: 5.2,
  engagementDelta: 1.1,
  impressions: 894000,
  impressionsDelta: 14.8,
  reach: 512000,
  reachDelta: 12.3
}

export const series = {
  '7d': generateSeries(7, 44000),
  '30d': generateSeries(30, 42000),
  '90d': generateSeries(90, 38000)
}

export const posts = Array.from({ length: 6 }, (_, i) => ({
  id: `ig-${i}`,
  platform: 'instagram',
  date: '2024-01-' + String(15 - i).padStart(2, '0'),
  caption: [
    'A day in the life of a software engineer 💻✨',
    'Chasing sunsets and clean code 🌅☕',
    'Our team offsite was a dream! Slide to see more 📸',
    'Quick tip: 3 ways to clean up your CSS grid 🚀',
    'Behind the scenes: Designing our new dark mode UI 🎨',
    'Thank you to everyone who joined our live Q&A! 💬'
  ][i],
  thumbnailColor: '#5C1A3A',
  likes: 4500 - i * 400,
  comments: 320 - i * 25,
  shares: 180 - i * 15,
  saves: 220 - i * 20,
  impressions: 34000 - i * 2500,
  reach: 28000 - i * 2000
}))
