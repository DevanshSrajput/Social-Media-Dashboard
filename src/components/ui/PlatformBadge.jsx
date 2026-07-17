import { TwitterIcon as Twitter, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from './BrandIcons'

export function PlatformBadge({ platform }) {
  const configs = {
    twitter: { icon: Twitter, bg: 'bg-brand-twitter/10', text: 'text-brand-twitter', border: 'border-brand-twitter/20', label: 'Twitter / X' },
    instagram: { icon: Instagram, bg: 'bg-brand-instagram/10', text: 'text-brand-instagram', border: 'border-brand-instagram/20', label: 'Instagram' },
    linkedin: { icon: Linkedin, bg: 'bg-brand-linkedin/10', text: 'text-brand-linkedin', border: 'border-brand-linkedin/20', label: 'LinkedIn' }
  }

  const cfg = configs[platform]
  if (!cfg) return null
  const Icon = cfg.icon

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      <Icon className="w-3.5 h-3.5" />
      {cfg.label}
    </span>
  )
}
