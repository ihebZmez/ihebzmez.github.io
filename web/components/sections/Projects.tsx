import {ProjectCard} from '@/components/projects/ProjectCard'
import {ProjectsGrid} from '@/components/projects/ProjectsGrid'
import {SectionHeading} from '@/components/ui/SectionHeading'
import type {CategoryItem, ProjectCardItem} from '@/types/content'

type Props = {
  projects: ProjectCardItem[]
  categories: CategoryItem[]
  index: string
  heading?: string | null
  intro?: string | null
}

export function Projects({projects, categories, index, heading, intro}: Props) {
  const items = projects.map((project, i) => ({
    id: project._id,
    category: project.category?.slug ?? null,
    content: <ProjectCard project={project} priority={i < 2} />,
  }))
  const filters = categories
    .filter((category): category is CategoryItem & {slug: string; title: string} => Boolean(category.slug && category.title))
    .map(({slug, title}) => ({slug, title}))

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line bg-ink-950/40 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="projects-title" index={index} label="Projects" title={heading || 'Featured projects'} intro={intro} />
        <div data-reveal>
          <ProjectsGrid items={items} categories={filters} />
        </div>
      </div>
    </section>
  )
}
