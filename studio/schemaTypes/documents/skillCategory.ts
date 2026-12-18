import {CodeBlockIcon} from '@sanity/icons/CodeBlock'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'

/** Icon names must match the keys of the icon map in web/components/ui/SkillIcon.tsx */
export const SKILL_ICONS = [
  {title: 'Frontend (layout)', value: 'layout'},
  {title: 'Backend (server)', value: 'server'},
  {title: 'Database', value: 'database'},
  {title: 'DevOps (container)', value: 'container'},
  {title: 'Cloud', value: 'cloud'},
  {title: 'Architecture (blocks)', value: 'blocks'},
  {title: 'Security (shield)', value: 'shield'},
  {title: 'Automation (workflow)', value: 'workflow'},
  {title: 'Mobile', value: 'smartphone'},
  {title: 'Code', value: 'code'},
  {title: 'Terminal', value: 'terminal'},
  {title: 'Tools (wrench)', value: 'wrench'},
]

export const skillCategory = defineType({
  name: 'skillCategory',
  title: 'Skill category',
  type: 'document',
  icon: CodeBlockIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'skillCategory'}),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: {list: SKILL_ICONS},
      initialValue: 'code',
    }),
    defineField({
      name: 'skills',
      title: 'Technologies',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'Only list technologies you actually use.',
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: {title: 'title', skills: 'skills'},
    prepare: ({title, skills}) => ({
      title,
      subtitle: Array.isArray(skills) ? skills.join(', ') : undefined,
    }),
  },
})
