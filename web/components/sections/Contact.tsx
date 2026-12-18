import {ArrowUpRight, Globe, Mail} from 'lucide-react'
import type {ReactNode} from 'react'

import {SectionHeading} from '@/components/ui/SectionHeading'
import {SocialIcon} from '@/components/ui/SocialIcon'
import type {Profile, Settings} from '@/types/content'

import {ContactForm} from './ContactForm'

type Props = {
  profile: Profile | null
  settings: Settings | null
  index: string
}

type Channel = {key: string; label: string; value: string; href: string; icon: ReactNode; external: boolean}

export function Contact({profile, settings, index}: Props) {
  const channels: Channel[] = []

  if (profile?.email) {
    channels.push({
      key: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail className="h-5 w-5" aria-hidden="true" />,
      external: false,
    })
  }
  for (const link of profile?.socialLinks ?? []) {
    if (!link?.url) continue
    channels.push({
      key: link._id,
      label: link.label ?? link.platform ?? 'Link',
      value: link.handle || link.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
      href: link.url,
      icon: <SocialIcon platform={link.platform} className="h-5 w-5" />,
      external: !link.url.startsWith('mailto:'),
    })
  }
  if (profile?.primaryWebsite) {
    channels.push({
      key: 'website',
      label: 'Professional website',
      value: profile.primaryWebsite.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
      href: profile.primaryWebsite,
      icon: <Globe className="h-5 w-5" aria-hidden="true" />,
      external: true,
    })
  }

  const form = settings?.contactForm
  const showForm = Boolean(form?.enabled && form.formId && (form.provider === 'formspree' || form.provider === 'web3forms'))
  const copy = settings?.contactSection

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/2 -z-10 h-[30rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(94_234_212/0.09),transparent)]"
      />
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          index={index}
          label="Contact"
          title={copy?.heading || "Let's build something"}
          intro={copy?.intro || 'Have a project, a role or a technical challenge in mind? Get in touch.'}
        />

        <div className={showForm ? 'grid gap-10 lg:grid-cols-[1fr_1.2fr]' : ''}>
          {channels.length ? (
            <ul className={showForm ? 'space-y-3' : 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3'}>
              {channels.map((channel) => (
                <li key={channel.key} data-reveal>
                  <a
                    href={channel.href}
                    {...(channel.external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
                    className="card group flex items-center gap-4 p-5 transition-colors duration-300 hover:border-accent/40"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-fg-soft transition-colors group-hover:text-accent">
                      {channel.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted">{channel.label}</span>
                      <span className="block truncate text-fg">{channel.value}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-fg-soft" data-reveal>
              Contact details will be published soon.
            </p>
          )}

          {showForm && form?.formId ? (
            <div data-reveal>
              <ContactForm provider={form.provider as 'formspree' | 'web3forms'} formId={form.formId} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
