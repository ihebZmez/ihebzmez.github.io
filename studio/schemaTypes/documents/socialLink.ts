import { LinkIcon } from "@sanity/icons/Link";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";
import { defineField, defineType } from "sanity";

export const SOCIAL_PLATFORMS = [
  { title: "GitHub", value: "github" },
  { title: "LinkedIn", value: "linkedin" },
  { title: "X / Twitter", value: "x" },
  { title: "GitLab", value: "gitlab" },
  { title: "Stack Overflow", value: "stackoverflow" },
  { title: "Website", value: "website" },
  { title: "Email", value: "email" },
  { title: "Other", value: "other" },
];

export const socialLink = defineType({
  name: "socialLink",
  title: "Social link",
  type: "document",
  icon: LinkIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "socialLink" }),
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: { list: SOCIAL_PLATFORMS },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: 'Accessible label, e.g. "GitHub profile".',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) =>
        rule.required().uri({ scheme: ["http", "https", "mailto"] }),
    }),
    defineField({
      name: "handle",
      title: "Handle",
      type: "string",
      description: 'Optional display text, e.g. "@ihebzmez".',
    }),
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});
