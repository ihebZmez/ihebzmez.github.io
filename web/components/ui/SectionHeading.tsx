type Props = {
  index: string
  label: string
  title: string
  intro?: string | null
  id?: string
}

/** Consistent numbered section header, e.g. "02 / Projects". */
export function SectionHeading({index, label, title, intro, id}: Props) {
  return (
    <header className="mb-12 max-w-2xl md:mb-16" data-reveal>
      <p className="eyebrow mb-4">
        <span className="text-muted">{index} /</span> {label}
      </p>
      <h2 id={id} className="font-display text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-base leading-relaxed text-pretty text-fg-soft sm:text-lg">{intro}</p> : null}
    </header>
  )
}
