import {defineField, defineType} from 'sanity'

/** A single, verifiable professional statistic shown in the hero. */
export const stat = defineType({
  name: 'stat',
  title: 'Statistic',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'Short value, e.g. "5+". Only publish figures you can verify.',
      validation: (rule) => rule.required().max(12),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'What the value measures, e.g. "Years of experience".',
      validation: (rule) => rule.required().max(40),
    }),
  ],
  preview: {
    select: {title: 'value', subtitle: 'label'},
  },
})
