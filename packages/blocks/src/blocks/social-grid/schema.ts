import { Link, Users } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

import { imageWithAltField } from "../../lib/schema-fields";

const SOCIAL_PLATFORMS = [
  { title: "Reddit", value: "reddit" },
  { title: "X (Twitter)", value: "x" },
  { title: "YouTube", value: "youtube" },
  { title: "GitHub", value: "github" },
  { title: "LinkedIn", value: "linkedin" },
  { title: "Facebook", value: "facebook" },
  { title: "Instagram", value: "instagram" },
  { title: "Slack", value: "slack" },
] as const;

const socialGridItem = defineArrayMember({
  fields: [
    defineField({
      description: "Choose the platform icon displayed in the card.",
      name: "platform",
      options: {
        layout: "dropdown",
        list: [...SOCIAL_PLATFORMS],
      },
      title: "Platform",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      description: 'Name at the bottom of the card, for example "Reddit".',
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    imageWithAltField({
      description: "Optional image that replaces the platform icon.",
      name: "logo",
      title: "Logo",
    }),
    defineField({
      description: "Where the card links to, for example a profile page.",
      name: "url",
      title: "Link URL",
      type: "customUrl",
    }),
  ],
  icon: Link,
  name: "socialGridItem",
  preview: {
    prepare: ({ label, platform }) => ({
      subtitle: platform,
      title: label || platform || "Social card",
    }),
    select: {
      label: "label",
      platform: "platform",
    },
  },
  type: "object",
});

export const socialGridSchema = defineType({
  description: "A heading and a row of cards linking to social profiles.",
  fields: [
    defineField({
      description: 'Short label above the title, for example "Socials".',
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
    }),
    defineField({
      description:
        'Main heading for the block, for example "Join our community".',
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      description: "Paragraph below the title.",
      name: "subtitle",
      rows: 2,
      title: "Subtitle",
      type: "text",
    }),
    defineField({
      description: "Cards shown in the row.",
      name: "socials",
      of: [socialGridItem],
      title: "Social Cards",
      type: "array",
    }),
  ],
  icon: Users,
  name: "socialGrid",
  preview: {
    prepare: ({ title, socials = [] }) => {
      const count = socials.length;
      const label = count === 1 ? "card" : "cards";
      return {
        subtitle: `${count} ${label}`,
        title: title || "Social Grid",
      };
    },
    select: {
      socials: "socials",
      title: "title",
    },
  },
  title: "Social Grid",
  type: "object",
});
