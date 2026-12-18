import {cn} from '@/lib/format'

export function TechList({items, className, max}: {items: string[] | null | undefined; className?: string; max?: number}) {
  if (!items?.length) return null
  const visible = max ? items.slice(0, max) : items
  const hidden = max ? items.length - visible.length : 0
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)} aria-label="Technologies">
      {visible.map((tech) => (
        <li key={tech} className="chip">
          {tech}
        </li>
      ))}
      {hidden > 0 ? <li className="chip text-muted">+{hidden}</li> : null}
    </ul>
  )
}
