import {ArrowUp} from 'lucide-react'

import {SocialIcon} from '@/components/ui/SocialIcon'
import type {Profile} from '@/types/content'

export function Footer({name, brand, note, profile}: {name: string; brand: string; note?: string | null; profile: Profile | null}) {
  const year = new Date().getFullYear()
  const links = (profile?.socialLinks ?? []).filter((link) => link?.url)

  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-start justify-between gap-6 text-sm text-muted sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs font-bold tracking-[0.14em] text-fg">{brand}</p>
          <p className="mt-2">
            © {year} {name}. {note}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {links.map((link) => (
            <a
              key={link._id}
              href={link.url!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label ?? link.platform ?? 'Social link'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors hover:border-accent/50 hover:text-accent"
            >
              <SocialIcon platform={link.platform} />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
