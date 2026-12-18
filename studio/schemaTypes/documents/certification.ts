import {CheckmarkCircleIcon as CertificateIcon} from '@sanity/icons/CheckmarkCircle'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'

import {urlField} from '../objects/fields'

export const certification = defineType({
  name: 'certification',
  title: 'Certification / training / achievement',
  type: 'document',
  icon: CertificateIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'certification'}),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          {title: 'Certification', value: 'certification'},
          {title: 'Professional training', value: 'training'},
          {title: 'Technical achievement', value: 'achievement'},
        ],
        layout: 'radio',
      },
      initialValue: 'certification',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required().max(140),
    }),
    defineField({name: 'issuer', title: 'Issuer / organisation', type: 'string'}),
    defineField({name: 'issueDate', title: 'Issue date', type: 'date', options: {dateFormat: 'MMMM YYYY'}}),
    defineField({
      name: 'expiryDate',
      title: 'Expiry date',
      type: 'date',
      options: {dateFormat: 'MMMM YYYY'},
      description: 'Leave empty if it does not expire.',
    }),
    defineField({name: 'credentialId', title: 'Credential ID', type: 'string'}),
    urlField('credentialUrl', 'Verification URL'),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({name: 'badge', title: 'Badge / logo', type: 'imageWithAlt'}),
  ],
  preview: {
    select: {title: 'name', issuer: 'issuer', kind: 'kind', media: 'badge'},
    prepare: ({title, issuer, kind, media}) => ({
      title,
      subtitle: [kind, issuer].filter(Boolean).join(' · '),
      media,
    }),
  },
})
