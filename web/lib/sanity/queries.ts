import {defineQuery} from 'next-sanity'

/**
 * GROQ queries. Each projection returns only the fields the UI renders.
 * Run `npm run typegen` in /studio after editing to regenerate result types.
 */

const imageFields = /* groq */ `
  _type,
  alt,
  caption,
  crop,
  hotspot,
  asset->{_id, url, metadata{lqip, dimensions{width, height, aspectRatio}}}
`

const visibleProject = /* groq */ `_type == "project" && isPublished != false && defined(slug.current)`

export const SITE_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteTitle,
    siteDescription,
    keywords,
    brand,
    footerNote,
    ogImage{${imageFields}},
    experienceSection,
    projectsSection,
    skillsSection,
    certificationsSection,
    contactSection,
    contactForm{enabled, provider, formId}
  },
  "profile": *[_type == "profile" && _id == "profile"][0]{
    fullName,
    headline,
    roles,
    location,
    intro,
    biography,
    availability,
    stats[]{_key, value, label},
    email,
    phone,
    primaryWebsite,
    "cvUrl": cv.asset->url,
    profileImage{${imageFields}},
    socialLinks[]->{_id, platform, label, url, handle}
  }
}`)

export const HOME_QUERY = defineQuery(`{
  "experiences": *[_type == "experience"] | order(orderRank asc, startDate desc){
    _id,
    company,
    companyUrl,
    role,
    employmentType,
    location,
    startDate,
    endDate,
    isCurrent,
    description,
    responsibilities,
    technologies,
    logo{${imageFields}}
  },
  "projects": *[${visibleProject}] | order(featured desc, orderRank asc){
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    featured,
    role,
    year,
    technologies,
    githubUrl,
    liveUrl,
    "category": category->{title, "slug": slug.current},
    coverImage{${imageFields}}
  },
  "categories": *[_type == "projectCategory" && count(*[${visibleProject} && references(^._id)]) > 0]
    | order(orderRank asc){_id, title, "slug": slug.current},
  "skills": *[_type == "skillCategory"] | order(orderRank asc){
    _id,
    title,
    description,
    icon,
    skills
  },
  "certifications": *[_type == "certification"] | order(orderRank asc){
    _id,
    kind,
    name,
    issuer,
    issueDate,
    expiryDate,
    credentialId,
    credentialUrl,
    description,
    badge{${imageFields}}
  },
  "education": *[_type == "education"] | order(orderRank asc){
    _id,
    institution,
    degree,
    field,
    location,
    startDate,
    endDate,
    description,
    logo{${imageFields}}
  }
}`)

export const PROJECT_SLUGS_QUERY = defineQuery(
  `*[${visibleProject}]{"slug": slug.current, _updatedAt}`,
)

export const PROJECT_QUERY = defineQuery(`*[${visibleProject} && slug.current == $slug][0]{
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  shortDescription,
  seoDescription,
  featured,
  role,
  year,
  technologies,
  features,
  highlights,
  githubUrl,
  liveUrl,
  overview,
  challenge,
  solution,
  architecture,
  results,
  "category": category->{title, "slug": slug.current},
  coverImage{${imageFields}},
  gallery[]{_key, ${imageFields}},
  "next": *[${visibleProject} && slug.current != $slug] | order(orderRank asc)[0]{title, "slug": slug.current}
}`)
