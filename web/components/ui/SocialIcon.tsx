import {Globe, Link as LinkIcon, Mail} from 'lucide-react'

import {GitHubIcon, LinkedInIcon, XIcon} from './BrandIcons'

export function SocialIcon({platform, className = 'h-4 w-4'}: {platform: string | null; className?: string}) {
  switch (platform) {
    case 'github':
    case 'gitlab':
      return <GitHubIcon className={className} />
    case 'linkedin':
      return <LinkedInIcon className={className} />
    case 'x':
      return <XIcon className={className} />
    case 'email':
      return <Mail className={className} aria-hidden="true" />
    case 'website':
      return <Globe className={className} aria-hidden="true" />
    default:
      return <LinkIcon className={className} aria-hidden="true" />
  }
}
