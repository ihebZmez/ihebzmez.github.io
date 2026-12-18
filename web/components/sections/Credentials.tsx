import {ArrowUpRight, Award, BadgeCheck, GraduationCap, Trophy} from 'lucide-react'

import {SanityImage} from '@/components/ui/SanityImage'
import {SectionHeading} from '@/components/ui/SectionHeading'
import {formatMonthYear, formatRange, formatYear} from '@/lib/format'
import type {CertificationItem, EducationItem} from '@/types/content'

type Props = {
  certifications: CertificationItem[]
  education: EducationItem[]
  index: string
  heading?: string | null
  intro?: string | null
}

const GROUPS = [
  {kind: 'certification', title: 'Certifications', icon: BadgeCheck},
  {kind: 'training', title: 'Professional training', icon: Award},
  {kind: 'achievement', title: 'Technical achievements', icon: Trophy},
] as const

/** Education + certifications. Each block hides itself when empty; the section is omitted entirely upstream. */
export function Credentials({certifications, education, index, heading, intro}: Props) {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="border-t border-line bg-ink-950/40 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="certifications-title"
          index={index}
          label="Credentials"
          title={heading || 'Certifications & education'}
          intro={intro}
        />

        <div className="grid gap-14 lg:grid-cols-2">
          {education.length ? (
            <div>
              <h3 className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-muted uppercase">
                <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" /> Education
              </h3>
              <ul className="space-y-4">
                {education.map((item) => {
                  const range = formatRange(item.startDate, item.endDate, false, formatYear)
                  return (
                    <li key={item._id} data-reveal className="card flex gap-4 p-5">
                      {item.logo?.asset ? (
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line bg-white">
                          <SanityImage image={item.logo} width={96} aspectRatio={1} sizes="44px" fallbackAlt={item.institution ?? ''} className="h-full w-full object-contain" />
                        </div>
                      ) : null}
                      <div className="min-w-0">
                        <p className="font-display font-semibold text-fg">{item.degree}</p>
                        <p className="mt-0.5 text-sm text-fg-soft">
                          {item.institution}
                          {item.field ? <span className="text-muted"> · {item.field}</span> : null}
                        </p>
                        {range || item.location ? (
                          <p className="mt-2 font-mono text-xs text-muted">{[range, item.location].filter(Boolean).join(' · ')}</p>
                        ) : null}
                        {item.description ? <p className="mt-3 text-sm leading-relaxed text-fg-soft">{item.description}</p> : null}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null}

          {GROUPS.map((group) => {
            const list = certifications.filter((item) => (item.kind ?? 'certification') === group.kind)
            if (!list.length) return null
            const Icon = group.icon
            return (
              <div key={group.kind}>
                <h3 className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-muted uppercase">
                  <Icon className="h-4 w-4 text-accent" aria-hidden="true" /> {group.title}
                </h3>
                <ul className="space-y-4">
                  {list.map((item) => {
                    const issued = formatMonthYear(item.issueDate)
                    const expires = formatMonthYear(item.expiryDate)
                    return (
                      <li key={item._id} data-reveal className="card flex gap-4 p-5">
                        {item.badge?.asset ? (
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line bg-white">
                            <SanityImage image={item.badge} width={96} aspectRatio={1} sizes="44px" fallbackAlt={item.name ?? ''} className="h-full w-full object-contain" />
                          </div>
                        ) : null}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <p className="font-display font-semibold text-fg">{item.name}</p>
                            {item.credentialUrl ? (
                              <a
                                href={item.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 text-xs text-fg-soft hover:text-accent"
                              >
                                Verify <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : null}
                          </div>
                          {item.issuer ? <p className="mt-0.5 text-sm text-fg-soft">{item.issuer}</p> : null}
                          {issued || expires || item.credentialId ? (
                            <p className="mt-2 font-mono text-xs text-muted">
                              {[issued ? `Issued ${issued}` : null, expires ? `Expires ${expires}` : null, item.credentialId ? `ID ${item.credentialId}` : null]
                                .filter(Boolean)
                                .join(' · ')}
                            </p>
                          ) : null}
                          {item.description ? <p className="mt-3 text-sm leading-relaxed text-fg-soft">{item.description}</p> : null}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
