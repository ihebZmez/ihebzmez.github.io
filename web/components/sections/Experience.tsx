import {ArrowUpRight, MapPin} from 'lucide-react'

import {SanityImage} from '@/components/ui/SanityImage'
import {SectionHeading} from '@/components/ui/SectionHeading'
import {TechList} from '@/components/ui/TechList'
import {formatDuration, formatRange} from '@/lib/format'
import type {ExperienceItem} from '@/types/content'

type Props = {
  items: ExperienceItem[]
  index: string
  heading?: string | null
  intro?: string | null
}

export function Experience({items, index, heading, intro}: Props) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="experience-title" index={index} label="Experience" title={heading || 'Professional experience'} intro={intro} />

        <ol data-timeline className="relative ml-1.5 border-l border-line md:ml-[11.5rem]">
          <span
            data-timeline-progress
            aria-hidden="true"
            className="absolute top-0 -left-px h-full w-px origin-top bg-gradient-to-b from-accent via-accent/60 to-transparent"
          />
          {items.map((item) => {
            const range = formatRange(item.startDate, item.endDate, item.isCurrent)
            const duration = formatDuration(item.startDate, item.endDate, item.isCurrent)
            return (
              <li key={item._id} data-reveal className="relative pb-14 pl-8 last:pb-0 md:pl-12">
                <span
                  aria-hidden="true"
                  className={
                    item.isCurrent
                      ? 'absolute top-2 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-ink-900 bg-accent shadow-[0_0_0_4px_rgb(94_234_212/0.15)]'
                      : 'absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full border border-line-strong bg-ink-800'
                  }
                />
                <div className="mb-3 font-mono text-xs text-muted md:absolute md:top-1.5 md:-left-[11.5rem] md:mb-0 md:w-36 md:text-right">
                  {range ? <time className="block text-fg-soft">{range}</time> : null}
                  {duration ? <span className="block">{duration}</span> : null}
                </div>

                <article className="card group p-6 transition-colors duration-300 hover:border-line-strong sm:p-7">
                  <header className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {item.logo?.asset ? (
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line bg-white">
                          <SanityImage image={item.logo} width={96} aspectRatio={1} sizes="44px" fallbackAlt={`${item.company} logo`} className="h-full w-full object-contain" />
                        </div>
                      ) : null}
                      <div>
                        <h3 className="font-display text-xl font-semibold text-fg">{item.role}</h3>
                        <p className="mt-1 text-sm text-fg-soft">
                          {item.companyUrl ? (
                            <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                              {item.company}
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            item.company
                          )}
                          {item.employmentType ? <span className="text-muted"> · {item.employmentType}</span> : null}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {item.isCurrent ? <span className="chip border-accent/30 text-accent">Current</span> : null}
                      {item.location ? (
                        <span className="inline-flex items-center gap-1 text-xs text-muted">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      ) : null}
                    </div>
                  </header>

                  {item.description ? <p className="mt-5 leading-relaxed text-fg-soft">{item.description}</p> : null}

                  {item.responsibilities?.length ? (
                    <div className="prose-portfolio mt-5 text-[0.95rem]">
                      <ul>
                        {item.responsibilities.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <TechList items={item.technologies} className="mt-6" />
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
