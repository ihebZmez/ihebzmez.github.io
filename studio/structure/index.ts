import {BookIcon} from '@sanity/icons/Book'
import {CaseIcon} from '@sanity/icons/Case'
import {CheckmarkCircleIcon as CertificateIcon} from '@sanity/icons/CheckmarkCircle'
import {CodeBlockIcon} from '@sanity/icons/CodeBlock'
import {CogIcon} from '@sanity/icons/Cog'
import {LinkIcon} from '@sanity/icons/Link'
import {ProjectsIcon} from '@sanity/icons/Projects'
import {TagIcon} from '@sanity/icons/Tag'
import {UserIcon} from '@sanity/icons/User'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import type {StructureResolver} from 'sanity/structure'

/**
 * Studio navigation, organised by content type.
 * Singletons open a single fixed document; ordered lists support drag-and-drop.
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Portfolio')
    .items([
      S.listItem()
        .title('Profile')
        .id('profile')
        .icon(UserIcon)
        .child(S.document().schemaType('profile').documentId('profile').title('Profile')),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings')),
      S.divider().title('Career'),
      orderableDocumentListDeskItem({type: 'experience', title: 'Experience', icon: CaseIcon, S, context}),
      orderableDocumentListDeskItem({type: 'education', title: 'Education', icon: BookIcon, S, context}),
      orderableDocumentListDeskItem({
        type: 'certification',
        title: 'Certifications & training',
        icon: CertificateIcon,
        S,
        context,
      }),
      S.divider().title('Work'),
      orderableDocumentListDeskItem({type: 'project', title: 'Projects', icon: ProjectsIcon, S, context}),
      orderableDocumentListDeskItem({
        type: 'projectCategory',
        title: 'Project categories',
        icon: TagIcon,
        S,
        context,
      }),
      orderableDocumentListDeskItem({type: 'skillCategory', title: 'Skills', icon: CodeBlockIcon, S, context}),
      S.divider().title('Links'),
      orderableDocumentListDeskItem({type: 'socialLink', title: 'Social links', icon: LinkIcon, S, context}),
    ])
