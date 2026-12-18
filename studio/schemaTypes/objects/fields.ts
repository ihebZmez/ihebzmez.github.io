import {defineField} from 'sanity'

/** Shared field factories to keep schemas consistent. */

export const technologiesField = (description = 'Technologies, languages, frameworks and tools.') =>
  defineField({
    name: 'technologies',
    title: 'Technologies',
    type: 'array',
    of: [{type: 'string'}],
    options: {layout: 'tags'},
    description,
    validation: (rule) => rule.unique(),
  })

export const urlField = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'url',
    description,
    validation: (rule) => rule.uri({scheme: ['http', 'https']}),
  })

export const bulletListField = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [{type: 'string'}],
    description,
  })
