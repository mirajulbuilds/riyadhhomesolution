import { BrandIcon } from './icons/BrandIcon'
import { useSite } from './site-context'

const LABELS = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', snapchat: 'Snapchat' } as const

/**
 * Social network tiles (links come from admin Settings; empty ones are hidden).
 * Each tile takes its network's own colour on hover (styles: `.social-tile` in index.css).
 * tone="dark" on the navy footer, tone="light" on white cards.
 */
export function SocialLinks({ tone, className = '' }: { tone: 'dark' | 'light'; className?: string }) {
  const site = useSite()
  if (site.social.length === 0) return null
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {site.social.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener"
            title={LABELS[s.name]}
            data-net={s.name}
            className={`social-tile social-tile--${tone}`}
          >
            <BrandIcon name={s.name} size={20} />
            <span className="sr-only">{LABELS[s.name]}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
