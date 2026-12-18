import {ArrowDown, ArrowUpRight, Download, MapPin} from 'lucide-react'

import {RoleRotator} from '@/components/motion/RoleRotator'
import {SanityImage} from '@/components/ui/SanityImage'
import {SocialIcon} from '@/components/ui/SocialIcon'
import {FALLBACK} from '@/lib/site'
import type {Profile, SkillCategoryItem} from '@/types/content'

type Props = {
  profile: Profile | null
  skills: SkillCategoryItem[]
  hasProjects: boolean
}

export function Hero({profile, skills, hasProjects}: Props) {
  const name = profile?.fullName || FALLBACK.name
  const headline = profile?.headline || FALLBACK.headline
  const roles = (profile?.roles ?? []).filter(Boolean)
  const heroLinks = (profile?.socialLinks ?? []).filter(
    (link) => link && (link.platform === 'github' || link.platform === 'linkedin') && link.url,
  )
  const stats = profile?.stats ?? []
  const [firstName, ...lastNames] = name.split(' ')
  const handle = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <section aria-labelledby="hero-title" className="noise relative isolate overflow-hidden pt-(--nav-height)">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(94_234_212/0.13),transparent)]"
      />

      <div className="container-page grid min-h-[calc(100svh-var(--nav-height))] items-center gap-14 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-24">
        <div>
          {profile?.availability?.isAvailable && profile.availability.label ? (
            <p data-hero className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {profile.availability.label}
            </p>
          ) : null}

          <h1 id="hero-title" data-hero className="font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.92] font-semibold tracking-[-0.035em] text-fg">
            {firstName}
            {lastNames.length ? (
              <>
                <br />
                <span className="text-fg/45">{lastNames.join(' ')}</span>
              </>
            ) : null}
          </h1>

          <p data-hero className="mt-7 max-w-xl text-lg font-medium text-fg sm:text-xl">
            {headline}
          </p>

          {roles.length > 1 ? (
            <p data-hero className="mt-3 font-mono text-sm text-muted">
              <span aria-hidden="true">{'> '}</span>
              <RoleRotator roles={roles} />
            </p>
          ) : null}

          {profile?.intro ? (
            <p data-hero className="mt-7 max-w-xl text-base leading-relaxed text-pretty text-fg-soft sm:text-lg">
              {profile.intro}
            </p>
          ) : null}

          <div data-hero className="mt-10 flex flex-wrap items-center gap-3">
            {hasProjects ? (
              <a href="#projects" className="btn-primary">
                View my projects <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            <a href="#contact" className={hasProjects ? 'btn-ghost' : 'btn-primary'}>
              Contact me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {profile?.cvUrl ? (
              <a href={`${profile.cvUrl}?dl=`} className="btn-ghost" download>
                Download CV <Download className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          {heroLinks.length || profile?.location ? (
            <div data-hero className="mt-10 flex flex-wrap items-center gap-5 text-sm text-muted">
              {heroLinks.map((link) => (
                <a
                  key={link._id}
                  href={link.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-fg"
                >
                  <SocialIcon platform={link.platform} />
                  <span className="link-underline">{link.label}</span>
                </a>
              ))}
              {profile?.location ? (
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {profile.location}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        <div data-hero className="relative">
          {profile?.profileImage?.asset ? (
            <div className="relative mx-auto mb-6 aspect-square w-40 overflow-hidden rounded-3xl border border-line sm:w-48 lg:mx-0">
              <SanityImage
                image={profile.profileImage}
                width={480}
                aspectRatio={1}
                sizes="192px"
                priority
                fallbackAlt={name}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}

          <figure className="card overflow-hidden shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)]" aria-label="Profile summary">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
              <span className="ml-3 font-mono text-[0.7rem] text-muted">~/{handle}</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-7 whitespace-pre-wrap text-fg-soft sm:p-6">
              <code>
                <span className="text-accent">❯</span> whoami{'\n'}
                <span className="text-fg">{name}</span>
                {'\n\n'}
                <span className="text-accent">❯</span> cat role.txt{'\n'}
                <span className="text-fg">{headline}</span>
                {skills.length ? (
                  <>
                    {'\n\n'}
                    <span className="text-accent">❯</span> ls ./stack{'\n'}
                    {skills.map((skill) => (
                      <span key={skill._id} className="mr-3 inline-block text-warm">
                        {(skill.title ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}/
                      </span>
                    ))}
                  </>
                ) : null}
                {'\n\n'}
                <span className="text-accent">❯</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent/80 motion-reduce:animate-none" aria-hidden="true" />
              </code>
            </pre>
          </figure>

          {stats.length ? (
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat._key} className="card px-4 py-4">
                  <dt className="text-xs text-muted">{stat.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-fg">{stat.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  )
}
