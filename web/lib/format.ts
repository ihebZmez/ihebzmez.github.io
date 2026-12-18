const monthYear = new Intl.DateTimeFormat('en', {month: 'short', year: 'numeric', timeZone: 'UTC'})
const yearOnly = new Intl.DateTimeFormat('en', {year: 'numeric', timeZone: 'UTC'})

function parse(date: string | null | undefined) {
  if (!date) return null
  const value = new Date(`${date}T00:00:00Z`)
  return Number.isNaN(value.getTime()) ? null : value
}

export function formatMonthYear(date: string | null | undefined) {
  const value = parse(date)
  return value ? monthYear.format(value) : null
}

export function formatYear(date: string | null | undefined) {
  const value = parse(date)
  return value ? yearOnly.format(value) : null
}

export function formatRange(
  start: string | null | undefined,
  end: string | null | undefined,
  isCurrent?: boolean | null,
  format: (d: string | null | undefined) => string | null = formatMonthYear,
) {
  const from = format(start)
  const to = isCurrent ? 'Present' : format(end)
  if (from && to) return `${from} — ${to}`
  return from || to || null
}

/** Human duration, e.g. "2 yrs 3 mos". */
export function formatDuration(start: string | null | undefined, end: string | null | undefined, isCurrent?: boolean | null) {
  const from = parse(start)
  const to = isCurrent ? new Date() : parse(end)
  if (!from || !to || to < from) return null
  const months = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth()) + 1
  const years = Math.floor(months / 12)
  const rest = months % 12
  return [years ? `${years} yr${years > 1 ? 's' : ''}` : null, rest ? `${rest} mo${rest > 1 ? 's' : ''}` : null]
    .filter(Boolean)
    .join(' ')
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}
