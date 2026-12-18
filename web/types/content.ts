import type {
  HOME_QUERY_RESULT,
  PROJECT_QUERY_RESULT,
  SITE_QUERY_RESULT,
} from './sanity.types'

/** Convenience aliases derived from the TypeGen output. */
export type SiteData = SITE_QUERY_RESULT
export type Settings = NonNullable<SITE_QUERY_RESULT['settings']>
export type Profile = NonNullable<SITE_QUERY_RESULT['profile']>
export type SocialLinkItem = NonNullable<Profile['socialLinks']>[number]

export type HomeData = HOME_QUERY_RESULT
export type ExperienceItem = HOME_QUERY_RESULT['experiences'][number]
export type ProjectCardItem = HOME_QUERY_RESULT['projects'][number]
export type CategoryItem = HOME_QUERY_RESULT['categories'][number]
export type SkillCategoryItem = HOME_QUERY_RESULT['skills'][number]
export type CertificationItem = HOME_QUERY_RESULT['certifications'][number]
export type EducationItem = HOME_QUERY_RESULT['education'][number]

export type ProjectDetail = NonNullable<PROJECT_QUERY_RESULT>

export type SanityImage = NonNullable<ProjectCardItem['coverImage']>
export type RichText = NonNullable<ProjectDetail['overview']>

export type SectionId = 'experience' | 'projects' | 'skills' | 'certifications' | 'contact'
