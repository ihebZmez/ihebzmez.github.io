import {
  Blocks,
  Cloud,
  Code,
  Container,
  Database,
  LayoutTemplate,
  type LucideIcon,
  Server,
  Shield,
  Smartphone,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react'

/** Keys must match SKILL_ICONS in studio/schemaTypes/documents/skillCategory.ts */
const ICONS: Record<string, LucideIcon> = {
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  container: Container,
  cloud: Cloud,
  blocks: Blocks,
  shield: Shield,
  workflow: Workflow,
  smartphone: Smartphone,
  code: Code,
  terminal: Terminal,
  wrench: Wrench,
}

export function SkillIcon({name, className = 'h-5 w-5'}: {name: string | null; className?: string}) {
  const Icon = (name && ICONS[name]) || Code
  return <Icon className={className} aria-hidden="true" strokeWidth={1.6} />
}
