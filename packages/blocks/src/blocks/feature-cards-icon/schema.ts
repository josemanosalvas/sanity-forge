import { LayoutGrid } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

import { lucideIconPreview } from "../../components/lucide-icon-preview";
import { definePortableTextField, iconField } from "../../lib/schema-fields";

const featureCardIconItem = defineArrayMember({
  fields: [
    iconField,
    defineField({
      description: "Card heading.",
      name: "title",
      title: "Title",
      type: "string",
    }),
    definePortableTextField(["block"], {
      description: "Text below the card heading.",
      name: "richText",
    }),
  ],
  name: "featureCardIcon",
  preview: {
    prepare: ({ icon, title }) => ({
      media: lucideIconPreview(icon),
      title: title ?? "Untitled",
    }),
    select: {
      icon: "icon",
      title: "title",
    },
  },
  type: "object",
});

export const featureCardsIconSchema = defineType({
  description:
    "A grid of feature cards, each with an icon, title and description.",
  fields: [
    defineField({
      description: "Short label above the title.",
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
    }),
    defineField({
      description: "Main heading for the block.",
      name: "title",
      title: "Title",
      type: "string",
    }),
    definePortableTextField(["block"], {
      description: "Paragraph above the cards.",
      name: "richText",
    }),
    defineField({
      description: "Cards shown in the grid.",
      name: "cards",
      of: [featureCardIconItem],
      title: "Cards",
      type: "array",
    }),
  ],
  icon: LayoutGrid,
  name: "featureCardsIcon",
  preview: {
    prepare: ({ title }) => ({
      subtitle: "Feature Cards with Icon",
      title,
    }),
    select: {
      title: "title",
    },
  },
  type: "object",
});
