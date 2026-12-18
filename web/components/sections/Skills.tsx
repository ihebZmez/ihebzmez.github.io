import {SectionHeading} from '@/components/ui/SectionHeading'
import {SkillIcon} from '@/components/ui/SkillIcon'
import type {SkillCategoryItem} from '@/types/content'

type Props = {
  categories: SkillCategoryItem[]
  index: string
  heading?: string | null
  intro?: string | null
}

export function Skills({categories, index, heading, intro}: Props) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="skills-title" index={index} label="Skills" title={heading || 'Technical skills'} intro={intro} />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <li
              key={category._id}
              data-reveal
              className={
                'card group relative overflow-hidden p-6 transition-colors duration-300 hover:border-line-strong sm:p-7' +
                (i === 0 && categories.length % 3 === 2 ? ' lg:col-span-2' : '')
              }
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent">
                  <SkillIcon name={category.icon} />
                </span>
                <h3 className="font-display text-lg font-semibold text-fg">{category.title}</h3>
              </div>
              {category.description ? <p className="mt-4 text-sm leading-relaxed text-fg-soft">{category.description}</p> : null}
              {category.skills?.length ? (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} technologies`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-line bg-ink-800/60 px-3 py-1.5 text-sm text-fg-soft transition-colors duration-200 hover:border-accent/40 hover:text-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
