import type {HomeData, SectionId} from '@/types/content'

export type SectionEntry = {id: SectionId; label: string}

/** Sections that have published content, in display order. Empty sections are hidden everywhere. */
export function getVisibleSections(home: HomeData): SectionEntry[] {
  const sections: Array<SectionEntry & {visible: boolean}> = [
    {id: 'experience', label: 'Experience', visible: home.experiences.length > 0},
    {id: 'projects', label: 'Projects', visible: home.projects.length > 0},
    {id: 'skills', label: 'Skills', visible: home.skills.length > 0},
    {id: 'certifications', label: 'Certifications', visible: home.certifications.length + home.education.length > 0},
    {id: 'contact', label: 'Contact', visible: true},
  ]
  return sections.filter((section) => section.visible).map(({id, label}) => ({id, label}))
}
