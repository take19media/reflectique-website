import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export default defineConfig({
  name: 'Reflectique',
  title: 'Reflectique',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: {
    types: [
      // Collections
      {
        name: 'collection',
        title: 'Collection',
        type: 'document',
        fields: [
          { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
          { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() },
          { name: 'description', title: 'Description', type: 'text' },
          { name: 'heroImage', title: 'Hero Image', type: 'image' },
          { name: 'order', title: 'Display Order', type: 'number', initialValue: 0 },
        ],
      },
      // Products
      {
        name: 'product',
        title: 'Product',
        type: 'document',
        fields: [
          { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
          { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() },
          { name: 'description', title: 'Description', type: 'text' },
          {
            name: 'images',
            title: 'Images',
            type: 'array',
            of: [{ type: 'image' }],
            validation: (Rule) => Rule.required().min(1),
          },
          { name: 'price', title: 'Price (£)', type: 'number', validation: (Rule) => Rule.required().min(0) },
          {
            name: 'materials',
            title: 'Materials',
            type: 'string',
            options: {
              list: [
                { title: 'Sterling Silver', value: 'sterling-silver' },
                { title: 'Gold', value: 'gold' },
                { title: 'Platinum', value: 'platinum' },
              ],
            },
            validation: (Rule) => Rule.required(),
          },
          {
            name: 'collection',
            title: 'Collection',
            type: 'reference',
            to: [{ type: 'collection' }],
          },
          { name: 'inStock', title: 'In Stock', type: 'boolean', initialValue: true },
          { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false },
        ],
      },
      // Site Settings
      {
        name: 'siteSettings',
        title: 'Site Settings',
        type: 'document',
        fields: [
          { name: 'brandName', title: 'Brand Name', type: 'string', validation: (Rule) => Rule.required() },
          { name: 'tagline', title: 'Tagline', type: 'string' },
          { name: 'heroImage', title: 'Homepage Hero Image', type: 'image' },
          { name: 'introText', title: 'Homepage Intro Text', type: 'text' },
        ],
      },
    ],
  },
})
