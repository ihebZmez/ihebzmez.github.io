import {CogIcon} from '@sanity/icons/Cog'
import {defineField, defineType} from 'sanity'

const sectionCopy = (name: string, title: string, defaultHeading: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group: 'sections',
    options: {collapsible: true, collapsed: true},
    fields: [
      defineField({name: 'heading', title: 'Heading', type: 'string', initialValue: defaultHeading}),
      defineField({name: 'intro', title: 'Introduction', type: 'text', rows: 3}),
    ],
  })

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'seo', title: 'SEO', default: true},
    {name: 'sections', title: 'Section copy'},
    {name: 'contact', title: 'Contact form'},
  ],
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Site title',
      type: 'string',
      group: 'seo',
      description: 'Default <title> and Open Graph title.',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'siteDescription',
      title: 'Site description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'Meta description (aim for 120–160 characters).',
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'keywords',
      title: 'Keywords',
      type: 'array',
      group: 'seo',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'ogImage',
      title: 'Social sharing image',
      type: 'imageWithAlt',
      group: 'seo',
      description: 'Recommended 1200 × 630 px.',
    }),
    defineField({
      name: 'brand',
      title: 'Brand / logo text',
      type: 'string',
      group: 'seo',
      initialValue: 'IHEB.DEV',
      validation: (rule) => rule.max(24),
    }),
    sectionCopy('experienceSection', 'Experience section', 'Professional experience'),
    sectionCopy('projectsSection', 'Projects section', 'Featured projects'),
    sectionCopy('skillsSection', 'Skills section', 'Technical skills'),
    sectionCopy('certificationsSection', 'Certifications & education section', 'Certifications & education'),
    sectionCopy('contactSection', 'Contact section', "Let's build something"),
    defineField({
      name: 'footerNote',
      title: 'Footer note',
      type: 'string',
      group: 'sections',
    }),
    defineField({
      name: 'contactForm',
      title: 'Contact form',
      type: 'object',
      group: 'contact',
      description:
        'Optional form powered by a third-party service. Formspree form IDs and Web3Forms access keys are designed to be public.',
      fields: [
        defineField({name: 'enabled', title: 'Enable contact form', type: 'boolean', initialValue: false}),
        defineField({
          name: 'provider',
          title: 'Provider',
          type: 'string',
          options: {
            list: [
              {title: 'Formspree', value: 'formspree'},
              {title: 'Web3Forms', value: 'web3forms'},
            ],
            layout: 'radio',
          },
          initialValue: 'formspree',
        }),
        defineField({
          name: 'formId',
          title: 'Form ID / access key',
          type: 'string',
          description: 'Formspree: the ID from https://formspree.io/f/<ID>. Web3Forms: the public access key.',
          validation: (rule) =>
            rule.custom((value, context) => {
              const parent = context.parent as {enabled?: boolean} | undefined
              if (parent?.enabled && !value) return 'Required when the form is enabled.'
              if (value && !/^[A-Za-z0-9-]+$/.test(value)) return 'Only letters, numbers and dashes.'
              return true
            }),
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site settings'}),
  },
})
