import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'familyPack',
  title: 'Family Pack',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Pack Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price ($)',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'serves',
      title: 'Serves',
      type: 'string',
      description: 'e.g. "4–6 people"',
    }),
    defineField({
      name: 'quantity',
      title: 'Quantity',
      type: 'string',
      description: 'e.g. "12 kebabs"',
    }),
    defineField({
      name: 'proteinChoices',
      title: 'Protein Choices',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Options the customer can choose from',
    }),
    defineField({
      name: 'comesWith',
      title: 'Comes With',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Items included in the pack',
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'price',
    },
    prepare({ title, subtitle }) {
      return { title, subtitle: `$${subtitle}` }
    },
  },
})
