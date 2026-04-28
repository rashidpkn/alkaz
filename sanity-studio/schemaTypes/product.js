export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'isFeatured',
      title: 'Is Featured',
      type: 'boolean',
      description: 'Highlight this product on the home page.',
      initialValue: false,
    },
    {
      name: 'price',
      title: 'Price',
      type: 'string',
      description: 'Optional pricing details (e.g. "Contact for Quote", "$1500 / metric ton")',
    },
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
      subtitle: 'category.title',
    },
  },
}
