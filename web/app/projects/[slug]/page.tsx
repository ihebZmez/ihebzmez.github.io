import {ArrowLeft, ArrowRight, ArrowUpRight, Check} from 'lucide-react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import type {ReactNode} from 'react'

import {MotionProvider} from '@/components/motion/MotionProvider'
import {GitHubIcon} from '@/components/ui/BrandIcons'
import {JsonLd} from '@/components/ui/JsonLd'
import {PortableText} from '@/components/ui/PortableText'
import {SanityImage} from '@/components/ui/SanityImage'
import {TechList} from '@/components/ui/TechList'
import {getProject, getProjectSlugs, getSiteData} from '@/lib/data'
import {urlForImage} from '@/lib/sanity/image'
import {absoluteUrl, FALLBACK} from '@/lib/site'
import type {RichText} from '@/types/content'

type Params = {slug: string}

/**
 * Static export needs at least one path for a dynamic segment.
 * When the CMS has no projects yet, a placeholder path renders the 404 page.
 */
const PLACEHOLDER = '__empty__'

export const dynamicParams = false

export async function generateStaticParams(): Promise<Params[]> {
  const slugs = await getProjectSlugs()
  return slugs.length ? slugs.map(({slug}) => ({slug})) : [{slug: PLACEHOLDER}]
}

export async function generateMetadata({params}: {params: Promise<Params>}): Promise<Metadata> {
  const {slug} = await params
  if (slug === PLACEHOLDER) return {title: 'Project not found', robots: {index: false}}
  const project = await getProject(slug)
  if (!project) return {title: 'Project not found', robots: {index: false}}

  const description = project.seoDescription || project.shortDescription || undefined
  const image = urlForImage(project.coverImage, 1200, 630)
  const path = `/projects/${project.slug}/`

  return {
    title: project.title ?? 'Project',
    description,
    alternates: {canonical: path},
    openGraph: {
      type: 'article',
      url: absoluteUrl(path),
      title: project.title ?? undefined,
      description,
      images: image ? [{url: image, width: 1200, height: 630, alt: project.coverImage?.alt ?? project.title ?? ''}] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: project.title ?? undefined,
      description,
      images: image ? [image] : undefined,
    },
  }
}

function Block({title, children}: {title: string; children: ReactNode}) {
  return (
    <section data-reveal className="border-t border-line pt-10 first:border-t-0 first:pt-0">
      <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight text-fg">{title}</h2>
      {children}
    </section>
  )
}

function hasText(value: RichText | null | undefined) {
  return Boolean(value?.length)
}

export default async function ProjectPage({params}: {params: Promise<Params>}) {
  const {slug} = await params
  if (slug === PLACEHOLDER) notFound()
  const [project, {profile}] = await Promise.all([getProject(slug), getSiteData()])
  if (!project) notFound()

  const author = profile?.fullName || FALLBACK.name
  const meta = [
    project.role ? {label: 'Role', value: project.role} : null,
    project.category?.title ? {label: 'Category', value: project.category.title} : null,
    project.year ? {label: 'Year', value: String(project.year)} : null,
  ].filter((item): item is {label: string; value: string} => Boolean(item))

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortDescription,
    url: absoluteUrl(`/projects/${project.slug}/`),
    dateModified: project._updatedAt,
    author: {'@type': 'Person', name: author, url: absoluteUrl('/')},
    ...(project.coverImage?.asset ? {image: urlForImage(project.coverImage, 1200)} : {}),
    ...(project.technologies?.length ? {keywords: project.technologies.join(', ')} : {}),
    ...(project.githubUrl ? {codeRepository: project.githubUrl} : {}),
  }

  return (
    <article className="pt-(--nav-height)">
      <JsonLd data={structuredData} />

      <header className="relative overflow-hidden border-b border-line">
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-page pt-12 pb-14 md:pt-16 md:pb-20">
          <nav aria-label="Breadcrumb" data-hero>
            <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
            </Link>
          </nav>

          <div className="mt-10 max-w-3xl">
            {project.category?.title || project.featured ? (
              <p data-hero className="eyebrow mb-5">
                {[project.featured ? 'Featured' : null, project.category?.title].filter(Boolean).join(' · ')}
              </p>
            ) : null}
            <h1 data-hero className="font-display text-4xl font-semibold tracking-[-0.03em] text-balance text-fg sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
            {project.shortDescription ? (
              <p data-hero className="mt-6 text-lg leading-relaxed text-pretty text-fg-soft">
                {project.shortDescription}
              </p>
            ) : null}
            {project.liveUrl || project.githubUrl ? (
              <div data-hero className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Live demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <GitHubIcon className="h-4 w-4" /> Source code
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          {project.coverImage?.asset ? (
            <div data-hero className="mt-14 overflow-hidden rounded-2xl border border-line bg-ink-800">
              <SanityImage
                image={project.coverImage}
                width={1800}
                aspectRatio={16 / 9}
                sizes="(min-width: 1152px) 1088px, 100vw"
                priority
                fallbackAlt={project.title ?? ''}
                className="h-auto w-full"
              />
            </div>
          ) : null}
        </div>
      </header>

      <div className="container-page grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0 space-y-14">
          {hasText(project.overview) ? (
            <Block title="Overview">
              <PortableText value={project.overview} />
            </Block>
          ) : null}
          {hasText(project.challenge) ? (
            <Block title="Problem & objectives">
              <PortableText value={project.challenge} />
            </Block>
          ) : null}
          {hasText(project.solution) || hasText(project.architecture) ? (
            <Block title="Solution & architecture">
              <div className="space-y-6">
                <PortableText value={project.solution} />
                <PortableText value={project.architecture} />
              </div>
            </Block>
          ) : null}
          {project.features?.length ? (
            <Block title="Main features">
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 rounded-xl border border-line bg-ink-850/60 p-4 text-[0.95rem] text-fg-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}
          {project.gallery?.length ? (
            <Block title="Screenshots">
              <ul className="grid gap-5 sm:grid-cols-2">
                {project.gallery.map((image) => (
                  <li key={image._key} className={project.gallery!.length === 1 ? 'sm:col-span-2' : undefined}>
                    <figure>
                      <div className="overflow-hidden rounded-xl border border-line bg-ink-800">
                        <SanityImage image={image} width={1200} sizes="(min-width: 1024px) 400px, 100vw" className="h-auto w-full" />
                      </div>
                      {image.caption ? <figcaption className="mt-2 text-xs text-muted">{image.caption}</figcaption> : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}
          {hasText(project.results) ? (
            <Block title="Results & achievements">
              <PortableText value={project.results} />
            </Block>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:self-start" aria-label="Project details">
          <div data-reveal className="card space-y-7 p-6">
            {meta.length ? (
              <dl className="space-y-4">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">{item.label}</dt>
                    <dd className="mt-1 text-fg">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {project.technologies?.length ? (
              <div>
                <h2 className="mb-3 font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">Technologies</h2>
                <TechList items={project.technologies} />
              </div>
            ) : null}
            {project.highlights?.length ? (
              <div>
                <h2 className="mb-3 font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">Highlights</h2>
                <div className="prose-portfolio text-sm">
                  <ul>
                    {project.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
            {project.liveUrl || project.githubUrl ? (
              <div className="flex flex-col gap-2 border-t border-line pt-5 text-sm">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-between text-fg-soft hover:text-accent">
                    Live demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-between text-fg-soft hover:text-accent">
                    Source code <GitHubIcon className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </aside>
      </div>

      <nav aria-label="More projects" className="border-t border-line">
        <div className="container-page flex flex-wrap items-center justify-between gap-6 py-12">
          <Link href="/#projects" className="btn-ghost">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects
          </Link>
          {project.next?.slug ? (
            <Link href={`/projects/${project.next.slug}/`} className="group text-right">
              <span className="block font-mono text-xs text-muted">Next project</span>
              <span className="mt-1 inline-flex items-center gap-2 font-display text-xl font-semibold text-fg group-hover:text-accent">
                {project.next.title} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ) : null}
        </div>
      </nav>

      <MotionProvider />
    </article>
  )
}
