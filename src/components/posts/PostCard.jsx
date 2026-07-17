import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react'
import { PlatformBadge } from '../ui/PlatformBadge'

export function PostCard({ post, showBadge = false }) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })

  const formatCount = (num) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num
  }

  const platformColors = {
    twitter: '#1DA1F2',
    instagram: '#E1306C',
    linkedin: '#0077B5'
  }
  const brandColor = platformColors[post.platform] || '#6366F1'

  return (
    <div className="flex flex-col rounded-xl border overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-lg bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border text-light-textPrimary dark:text-dark-textPrimary">
      {/* Thumbnail placeholder */}
      <div
        className="h-[140px] w-full relative flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${post.thumbnailColor} 0%, ${brandColor}80 100%)`
        }}
      >
        {showBadge && (
          <div className="absolute top-3 left-3 z-10">
            <PlatformBadge platform={post.platform} />
          </div>
        )}
        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/50 font-bold uppercase tracking-wider select-none font-mono">
          {post.platform.substring(0, 2)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-semibold text-light-textSecondary dark:text-dark-textSecondary block mb-1.5 font-sans uppercase">
            {formattedDate}
          </span>
          <p className="text-sm leading-relaxed mb-4 line-clamp-2 text-light-textPrimary dark:text-dark-textPrimary font-sans">
            {post.caption}
          </p>
        </div>

        {/* Metrics Row */}
        <div className="flex items-center justify-between border-t pt-3 border-light-border dark:border-dark-border text-xs font-semibold font-mono text-light-textSecondary dark:text-dark-textSecondary">
          <div className="flex items-center gap-1.5 hover:text-delta-negative cursor-pointer transition-colors duration-150">
            <Heart className="w-4 h-4" />
            <span>{formatCount(post.likes)}</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-brand-twitter cursor-pointer transition-colors duration-150">
            <MessageCircle className="w-4 h-4" />
            <span>{formatCount(post.comments)}</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-delta-positive cursor-pointer transition-colors duration-150">
            <Share2 className="w-4 h-4" />
            <span>{formatCount(post.shares)}</span>
          </div>
          {post.saves !== undefined && (
            <div className="flex items-center gap-1.5 hover:text-brand-overview cursor-pointer transition-colors duration-150">
              <Bookmark className="w-4 h-4" />
              <span>{formatCount(post.saves)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
