import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'kebaberie',
  title: 'Kebaberie CMS',

  projectId: 'n6oizt2i',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Menu Items')
              .child(S.documentTypeList('menuItem').title('Menu Items')),
            S.listItem()
              .title('Family Packs')
              .child(S.documentTypeList('familyPack').title('Family Packs')),
            S.listItem()
              .title('Catering')
              .child(S.documentTypeList('catering').title('Catering')),
            S.divider(),
            S.listItem()
              .title('Site Settings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Site Settings')
              ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
