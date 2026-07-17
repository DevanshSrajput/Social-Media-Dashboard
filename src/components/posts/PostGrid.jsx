import { useState } from 'react'
import { PostCard } from './PostCard'

export function PostGrid({ posts, showBadge = false, platformColor }) {
  const [sortBy, setSortBy] = useState('likes')

  if (!posts || posts.length === 0) return null

  const sortedPosts = [...posts].sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0))

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">
          Top Performing Posts
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-light-textSecondary dark:text-dark-textSecondary uppercase">
            Sort By
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border cursor-pointer outline-none transition-all duration-200 text-light-textPrimary dark:text-dark-textPrimary hover:border-brand-overview focus:ring-2 focus:ring-brand-overview/20"
          >
            <option value="likes">Likes</option>
            <option value="comments">Comments</option>
            <option value="shares">Shares</option>
            <option value="impressions">Impressions</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPosts.map((post, i) => (
          <PostCard key={post.id} post={post} showBadge={showBadge} index={i} />
        ))}
      </div>
    </div>
  )
}
