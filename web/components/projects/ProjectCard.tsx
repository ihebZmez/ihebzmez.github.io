import {ArrowUpRight, FolderGit2, Star} from 'lucide-react'
import Link from 'next/link'

import {GitHubIcon} from '@/components/ui/BrandIcons'
import {SanityImage} from '@/components/ui/SanityImage'
import {TechList} from '@/components/ui/TechList'
import type {ProjectCardItem} from '@/types/content'

/** Server-rendered project card. The whole card links to the case study; external links sit above it. */
export function ProjectCard({project, priority = false}: {project: ProjectCardItem; priority?: boolean}) {
  const href = `/projects/${project.slug}/`

  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-[border-color,transform,box-shadow] duration-500 ease-out-quart hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_80px_-40px_rgb(94_234_212/0.35)] motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-800">
        {project.coverImage?.asset ? (
          <SanityImage
            image={project.coverImage}
            width={960}
            aspectRatio={16 / 10}
            sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            fallbackAlt={project.title ?? ''}
            className="h-full w-full object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="bg-grid flex h-full w-full items-center justify-center" aria-hidden="true">
            <FolderGit2 className="h-10 w-10 text-muted" strokeWidth={1.2} />
          </div>
        )}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink-950/80 px-2.5 py-1 text-[0.7rem] font-medium text-accent backdrop-blur">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" /> Featured
            </span>
          ) : null}
          {project.category?.title ? (
            <span className="rounded-full bg-ink-950/80 px-2.5 py-1 text-[0.7rem] text-fg-soft backdrop-blur">
              {project.category.title}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-fg">
            <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {project.title}
            </Link>
          </h3>
          <ArrowUpRight
            className="mt-1 h-5 w-5 shrink-0 text-muted transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </div>
        {project.role ? <p className="mt-1 font-mono text-xs text-muted">{project.role}</p> : null}
        {project.shortDescription ? (
          <p className="mt-4 text-[0.95rem] leading-relaxed text-fg-soft">{project.shortDescription}</p>
        ) : null}

        <TechList items={project.technologies} max={6} className="mt-5" />

        {project.githubUrl || project.liveUrl ? (
          <div className="relative z-10 mt-auto flex gap-4 pt-6 text-sm">
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-fg-soft hover:text-accent">
                Live demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-fg-soft hover:text-accent">
                <GitHubIcon className="h-3.5 w-3.5" /> Source
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}
