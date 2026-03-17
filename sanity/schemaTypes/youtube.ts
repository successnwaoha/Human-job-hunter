// sanity/schemaTypes/youtube.js
import { defineField, defineType } from "sanity";

export default defineType({
  name: "youtube",
  type: "object",
  title: "YouTube Embed",
  fields: [
    defineField({
      name: "url",
      type: "url",
      title: "YouTube Video URL",
    }),
  ],
  preview: {
    select: {
      url: "url",
    },
    prepare({ url }) {
      return {
        title: "YouTube Video",
        subtitle: url,
      };
    },
  },
});
