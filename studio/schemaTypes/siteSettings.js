import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  // Singleton — only one document of this type
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'weekdayHours',
      title: 'Weekday Hours (Mon–Sat)',
      type: 'string',
      description: 'e.g. Mon–Sat  10AM – 6PM',
    }),
    defineField({
      name: 'sundayHours',
      title: 'Sunday Hours',
      type: 'string',
      description: 'e.g. Sun  11AM – 5PM',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
    }),
    defineField({
      name: 'cateringContact',
      title: 'Catering Contact Name',
      type: 'string',
    }),
    defineField({
      name: 'cateringEmail',
      title: 'Catering Email',
      type: 'string',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Facebook URL',
      type: 'url',
    }),
    defineField({
      name: 'ritualUrl',
      title: 'Ritual Order URL',
      type: 'url',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' }
    },
  },
})
