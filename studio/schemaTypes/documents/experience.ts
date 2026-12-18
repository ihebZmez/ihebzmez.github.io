import {CaseIcon} from '@sanity/icons/Case'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'

import {bulletListField, technologiesField, urlField} from '../objects/fields'

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  icon: CaseIcon,
  orderings: [
    orderRankOrdering,
    {title: 'Start date, newest', name: 'startDateDesc', by: [{field: 'startDate', direction: 'desc'}]},
  ],
  fields: [
    orderRankField({type: 'experience', newItemPosition: 'before'}),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: 'role',
      title: 'Job title',
      type: 'string',
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment type',
      type: 'string',
      options: {
        list: ['Full-time', 'Part-time', 'Freelance', 'Contract', 'Internship', 'Self-employed'],
      },
    }),
    defineField({name: 'location', title: 'Location', type: 'string'}),
    urlField('companyUrl', 'Company website'),
    defineField({
      name: 'startDate',
      title: 'Start date',
      type: 'date',
      options: {dateFormat: 'MMMM YYYY'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isCurrent',
      title: 'Current position',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'endDate',
      title: 'End date',
      type: 'date',
      options: {dateFormat: 'MMMM YYYY'},
      hidden: ({parent}) => Boolean(parent?.isCurrent),
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const parent = context.parent as {isCurrent?: boolean; startDate?: string} | undefined
          if (parent?.isCurrent) return true
          if (!endDate) return 'Set an end date or mark the position as current.'
          if (parent?.startDate && endDate < parent.startDate) return 'End date must be after the start date.'
          return true
        }),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'Short summary of the role and its scope.',
    }),
    bulletListField('responsibilities', 'Responsibilities', 'One responsibility or accomplishment per item.'),
    technologiesField('Technologies used in this role.'),
    defineField({name: 'logo', title: 'Company logo', type: 'imageWithAlt'}),
  ],
  preview: {
    select: {title: 'role', company: 'company', start: 'startDate', current: 'isCurrent', media: 'logo'},
    prepare: ({title, company, start, current, media}) => ({
      title,
      subtitle: [company, start ? `${start.slice(0, 4)}${current ? ' → present' : ''}` : null]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
