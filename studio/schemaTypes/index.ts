import {certification} from './documents/certification'
import {education} from './documents/education'
import {experience} from './documents/experience'
import {project} from './documents/project'
import {projectCategory} from './documents/projectCategory'
import {skillCategory} from './documents/skillCategory'
import {socialLink} from './documents/socialLink'
import {imageWithAlt} from './objects/imageWithAlt'
import {richText} from './objects/richText'
import {stat} from './objects/stat'
import {profile} from './singletons/profile'
import {siteSettings} from './singletons/siteSettings'

export const SINGLETON_TYPES = new Set(['profile', 'siteSettings'])

export const schemaTypes = [
  // Objects
  imageWithAlt,
  richText,
  stat,
  // Singletons
  profile,
  siteSettings,
  // Documents
  experience,
  project,
  projectCategory,
  skillCategory,
  certification,
  education,
  socialLink,
]
