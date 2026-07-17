import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react'
import { PlatformBadge } from '../ui/PlatformBadge'

const platformColors = {
  twitter: '#1DA1F2',
  instagram: '#E1306C',
  linkedin: '#0077B5',
}

const formatCount = (num) => (num >= 1000 ? `${(num / 1000).toFixed(1)}K` : num)

export function PostCard({ post, showBadge = false, index = 0 }) {
  const brandColor = platformColors[post.platform] || '#6366F1'

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div
      className="flex flex-col rounded-xl border overflow-hidden transition-all duration-300 hover:-translate-y-2 bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-sm border-light-border dark:border-dark-border animate-fade-in-up"
      style={{
        animationDelay: `${index * 60}ms`,
        '--hover-glow': brandColor,
      }}
      onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 8px 30px ${brandColor}20`}
      onMouseLeave={(e) => e.currentTarget.style.boxShadow = ''}
    >
      <div
        className="h-[140px] w-full relative flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${post.thumbnailColor} 0%, ${brandColor}60 100%)`,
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

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-semibold text-light-textSecondary dark:text-dark-textSecondary block mb-1.5 uppercase">
            {formattedDate}
          </span>
          <p className="text-sm leading-relaxed mb-4 line-clamp-2">
            {post.caption}
          </p>
        </div>

        <div className="flex items-center justify-between border-t pt-3 border-light-border dark:border-dark-border text-xs font-semibold font-mono text-light-textSecondary dark:text-dark-textSecondary">
          <div className="flex items-center gap-1.5 hover:text-delta-negative transition-colors duration-200 cursor-pointer group">
            <Heart className="w-4 h-4 transition-transform duration-200 group-hover:scale-125" />
            <span>{formatCount(post.likes)}</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-brand-twitter transition-colors duration-200 cursor-pointer group">
            <MessageCircle className="w-4 h-4 transition-transform duration-200 group-hover:scale-125" />
            <span>{formatCount(post.comments)}</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-delta-positive transition-colors duration-200 cursor-pointer group">
            <Share2 className="w-4 h-4 transition-transform duration-200 group-hover:scale-125" />
            <span>{formatCount(post.shares)}</span>
          </div>
          {post.saves !== undefined && (
            <div className="flex items-center gap-1.5 hover:text-brand-overview transition-colors duration-200 cursor-pointer group">
              <Bookmark className="w-4 h-4 transition-transform duration-200 group-hover:scale-125" />
              <span>{formatCount(post.saves)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
