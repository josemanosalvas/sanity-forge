import { Play } from "lucide-react";
import { defineField, defineType } from "sanity";

import {
  definePortableTextField,
  muxVideoEmbedField,
} from "../../lib/schema-fields";

export const videoFeatureSchema = defineType({
  fields: [
    defineField({
      description: "Short label above the title.",
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
    }),
    defineField({
      description: "Heading above the video.",
      name: "title",
      title: "Title",
      type: "string",
    }),
    definePortableTextField(["block"], {
      description: "Paragraph below the title.",
      name: "richText",
    }),
    muxVideoEmbedField({
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      description: "Optional line below the video.",
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
  icon: Play,
  name: "videoFeature",
  preview: {
    prepare: ({ title }) => ({
      subtitle: "Video Block",
      title: title || "Video",
    }),
    select: {
      title: "title",
    },
  },
  title: "Video",
  type: "object",
});
