import {PortableText as BasePortableText, type PortableTextComponents} from '@portabletext/react'

import type {RichText, SanityImage as SanityImageType} from '@/types/content'

import {SanityImage} from './SanityImage'

const components: PortableTextComponents = {
  types: {
    imageWithAlt: ({value}: {value: SanityImageType}) => (
      <figure className="my-6 overflow-hidden rounded-xl border border-line">
        <SanityImage image={value} width={1400} sizes="(min-width: 1024px) 720px, 100vw" />
      </figure>
    ),
  },
  marks: {
    link: ({children, value}) => {
      const href: string = value?.href ?? '#'
      const external = /^https?:\/\//.test(href)
      return (
        <a href={href} {...(external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
          {children}
        </a>
      )
    },
  },
}

export function PortableText({value, className = 'prose-portfolio'}: {value: RichText | null | undefined; className?: string}) {
  if (!value?.length) return null
  return (
    <div className={className}>
      <BasePortableText value={value} components={components} />
    </div>
  )
}
