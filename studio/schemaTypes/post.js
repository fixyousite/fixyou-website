import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorName',
      title: 'Nome do Autor',
      type: 'string',
    }),
    defineField({
      name: 'authorRole',
      title: 'Cargo do Autor',
      type: 'string',
    }),
    defineField({
      name: 'mainImage',
      title: 'Imagem Principal',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'categories',
      title: 'Categorias',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'category'}]}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publicado em',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'readTime',
      title: 'Tempo de leitura (minutos)',
      type: 'number',
      description: 'Tempo estimado de leitura, em minutos (ex.: 5).',
      validation: (Rule) => Rule.min(1).integer(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Resumo',
      type: 'text',
      rows: 4,
      description: 'Breve resumo exibido no card da listagem.',
      validation: (Rule) => Rule.max(220).warning('Resumos curtos ficam melhores no card.'),
    }),
    defineField({
      name: 'body',
      title: 'Conteúdo',
      type: 'array',
      of: [{type: 'block'}, {type: 'image', options: {hotspot: true}}],
    }),
  ],
  preview: {
    select: {title: 'title', author: 'authorName', media: 'mainImage'},
    prepare({title, author, media}) {
      return {title, subtitle: author ? `por ${author}` : '', media}
    },
  },
})
