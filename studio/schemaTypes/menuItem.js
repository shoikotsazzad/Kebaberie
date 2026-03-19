import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Item Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Kebab Sandwich', value: 'kebab-sandwich' },
          { title: 'Kebab Plate', value: 'kebab-plate' },
          { title: 'Shawarma Sandwich', value: 'shawarma-sandwich' },
          { title: 'Shawarma Plate', value: 'shawarma-plate' },
          { title: 'Falafel', value: 'falafel' },
          { title: 'Salad', value: 'salad' },
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price ($)',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'addOnPrice',
      title: 'Add Assorted Sides Price ($)',
      type: 'number',
      description: 'Leave empty if no add-on available',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'isVegetarian',
      title: 'Vegetarian',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'includes',
      title: 'Includes (for plates)',
      type: 'string',
      description: 'e.g. "Choice of sides: hummus, fattoush..."',
    }),
    defineField({
      name: 'variants',
      title: 'Variants',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g. Traditional, Spicy',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
      media: 'image',
    },
  },
})
