import {BookIcon} from '@sanity/icons/Book'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'

export const education = defineType({
  name: 'education',
  title: 'Education',
  type: 'document',
  icon: BookIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'education'}),
    defineField({
      name: 'institution',
      title: 'Institution',
      type: 'string',
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: 'degree',
      title: 'Degree / diploma',
      type: 'string',
      validation: (rule) => rule.required().max(140),
    }),
    defineField({name: 'field', title: 'Field of study', type: 'string'}),
    defineField({name: 'location', title: 'Location', type: 'string'}),
    defineField({name: 'startDate', title: 'Start date', type: 'date', options: {dateFormat: 'YYYY'}}),
    defineField({
      name: 'endDate',
      title: 'End date (or expected)',
      type: 'date',
      options: {dateFormat: 'YYYY'},
    }),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({name: 'logo', title: 'Logo', type: 'imageWithAlt'}),
  ],
  preview: {
    select: {title: 'degree', subtitle: 'institution', media: 'logo'},
  },
})
