import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui/button'
import { client, urlFor } from '../lib/sanity'

// Artigo pelo slug da URL (corpo + categorias resolvidas para títulos)
const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  title,
  authorName,
  authorRole,
  mainImage,
  publishedAt,
  readTime,
  body,
  "categories": categories[]->title
}`

// Até 3 posts relacionados (mais recentes, excluindo o atual)
const RELATED_QUERY = `*[_type == "post" && slug.current != $slug] | order(publishedAt desc)[0...3]{
  _id,
  title,
  "slug": slug.current,
  mainImage,
  publishedAt,
  "categories": categories[]->title
}`

/**
 * Componentes customizados do Portable Text — injetam as classes do Design
 * System nas tags geradas pelo Sanity (títulos serifados, parágrafos legíveis,
 * blockquote com borda dourada lateral, listas, links e imagens embutidas).
 */
const portableComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="font-serif font-bold text-2xl md:text-3xl text-ink mt-12 mb-4 leading-snug">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-serif font-bold text-xl md:text-2xl text-ink mt-10 mb-3 leading-snug">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-serif font-bold text-lg md:text-xl text-ink mt-8 mb-2 leading-snug">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="font-sans text-lg text-ink/80 leading-relaxed mb-6">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-5 py-1 my-8 italic text-ink/70 text-lg md:text-xl leading-relaxed">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent font-semibold underline hover:no-underline"
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 mb-6 space-y-2 text-lg text-ink/80">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 mb-6 space-y-2 text-lg text-ink/80">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      return (
        <img
          src={urlFor(value).width(1200).fit('max').url()}
          alt={value.alt || ''}
          className="w-full rounded-2xl my-8 shadow-md select-none"
          loading="lazy"
        />
      )
    },
  },
}

/**
 * Página <BlogPost /> — Detalhe / Leitura de Artigo do Blog (dados via Sanity)
 *
 * Busca o artigo pelo slug da URL, renderiza o corpo em Portable Text com os
 * estilos do Design System, calcula o tempo de leitura e lista relacionados.
 */
export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Rola para o topo ao trocar de artigo
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  // Busca o artigo + relacionados sempre que o slug muda
  useEffect(() => {
    let active = true
    setLoading(true)

    Promise.all([
      client.fetch(POST_QUERY, { slug }),
      client.fetch(RELATED_QUERY, { slug }),
    ])
      .then(([postData, relatedData]) => {
        if (!active) return
        setPost(postData || null)
        setRelated(relatedData || [])
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        console.error('Erro ao buscar artigo no Sanity:', err)
        setError('Não foi possível carregar o artigo no momento.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  // Formata a data ISO para um formato amigável em pt-BR
  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateStr).toLocaleDateString('pt-BR', options)
  }

  // ===== Tela de carregamento elegante (skeleton) =====
  if (loading) {
    return (
      <main className="w-full bg-white pt-32 md:pt-40">
        <div className="container mx-auto px-6 max-w-3xl animate-pulse">
          <div className="h-4 w-40 bg-gray-200 rounded mb-10" />
          <div className="flex flex-col items-center text-center">
            <div className="h-6 w-24 bg-gray-200 rounded-md mb-6" />
            <div className="h-10 w-full bg-gray-200 rounded mb-3" />
            <div className="h-10 w-3/4 bg-gray-200 rounded mb-8" />
            <div className="h-4 w-56 bg-gray-200 rounded mb-10" />
          </div>
        </div>
        <div className="container mx-auto px-6 max-w-5xl my-10 md:my-14">
          <div className="w-full aspect-[21/9] min-h-[300px] md:min-h-[460px] bg-gray-200 rounded-2xl animate-pulse" />
        </div>
        <div className="container mx-auto px-6 max-w-3xl space-y-4 pb-20 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`h-4 bg-gray-200 rounded ${i % 3 === 2 ? 'w-2/3' : 'w-full'}`}
            />
          ))}
        </div>
      </main>
    )
  }

  // ===== Erro ou artigo inexistente =====
  if (error || !post) {
    return (
      <main className="w-full bg-[#fafafa] pt-32 pb-24 md:pt-40 text-center">
        <div className="container mx-auto px-6 max-w-lg flex flex-col items-center">
          <h2 className="font-serif text-3xl font-bold text-ink mb-4">
            {error ? 'Erro ao carregar' : 'Artigo não encontrado'}
          </h2>
          <p className="font-sans text-body mb-8">
            {error || 'O artigo solicitado não existe ou foi removido.'}
          </p>
          <Link to="/blog">
            <Button variant="primary" icon={ArrowLeft}>
              Voltar ao Blog
            </Button>
          </Link>
        </div>
      </main>
    )
  }

  const primaryCategory = post.categories?.[0]
  const heroImage = post.mainImage
    ? urlFor(post.mainImage).width(1600).height(686).fit('crop').url()
    : null

  return (
    <main className="w-full bg-white pt-32 md:pt-40">

      {/* Botão de Voltar ao Blog */}
      <div className="container mx-auto px-6 max-w-3xl mb-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-sans font-bold text-sm text-accent hover:underline group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Voltar para todos os artigos
        </Link>
      </div>

      {/* Cabeçalho do Artigo */}
      <header className="container mx-auto px-6 max-w-3xl text-center">

        {/* Categoria */}
        {primaryCategory && (
          <span className="inline-block bg-accent/10 text-accent font-sans font-bold text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-md mb-6 shadow-sm">
            {primaryCategory}
          </span>
        )}

        {/* Título Principal */}
        <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[46px] leading-[1.15] text-ink mb-6">
          {post.title}
        </h1>

        {/* Autor (se houver) */}
        {post.authorName && (
          <p className="font-sans text-sm text-ink mb-2">
            <span className="font-semibold">{post.authorName}</span>
            {post.authorRole ? (
              <span className="text-body opacity-70"> — {post.authorRole}</span>
            ) : null}
          </p>
        )}

        {/* Data e Tempo de Leitura */}
        <p className="font-sans text-sm text-body opacity-70 mb-8">
          Publicado em {formatDate(post.publishedAt)}
          {post.readTime ? ` • ${post.readTime} min de leitura` : ''}
        </p>

      </header>

      {/* Hero Image Principal */}
      {heroImage && (
        <section className="container mx-auto px-6 max-w-5xl my-10 md:my-14">
          <div className="w-full aspect-[21/9] min-h-[300px] md:min-h-[460px] overflow-hidden rounded-2xl shadow-lg border border-gray-100">
            <img
              src={heroImage}
              alt={post.title}
              className="w-full h-full object-cover select-none pointer-events-none"
            />
          </div>
        </section>
      )}

      {/* Corpo de Texto (Portable Text estilizado) */}
      <article className="container mx-auto px-6 max-w-3xl pb-20">
        {Array.isArray(post.body) && post.body.length > 0 ? (
          <PortableText value={post.body} components={portableComponents} />
        ) : (
          <p className="font-sans text-lg text-body">Este artigo ainda não possui conteúdo.</p>
        )}
      </article>

      {/* Rodapé: Artigos Relacionados */}
      {related.length > 0 && (
        <section className="w-full py-16 md:py-20 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-6 max-w-7xl">

            <h2 className="font-serif font-bold text-2xl md:text-3xl text-ink mb-10 text-center md:text-left">
              Continue lendo
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((relPost) => {
                const relCover = relPost.mainImage
                  ? urlFor(relPost.mainImage).width(600).height(338).fit('crop').url()
                  : null
                const relCategory = relPost.categories?.[0]

                return (
                  <article key={relPost._id} className="group flex">
                    <Link
                      to={`/blog/${relPost.slug}`}
                      className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 w-full"
                    >

                      <div className="relative aspect-video w-full overflow-hidden bg-gray-100 shrink-0">
                        {relCover ? (
                          <img
                            src={relCover}
                            alt={relPost.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 text-gray-400 font-serif text-xl">
                            FixYou
                          </div>
                        )}
                        {relCategory && (
                          <span className="absolute top-3 left-3 bg-accent text-white font-sans font-bold text-[9px] uppercase tracking-wider px-2 py-1 rounded shadow-sm z-10">
                            {relCategory}
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex flex-col flex-1">
                        <span className="font-sans text-[11px] text-body opacity-70 mb-2">
                          {formatDate(relPost.publishedAt)}
                        </span>
                        <h3 className="font-serif font-bold text-base md:text-lg text-ink group-hover:text-accent transition-colors duration-300 leading-snug line-clamp-2 mb-4">
                          {relPost.title}
                        </h3>
                        <div className="mt-auto flex items-center gap-1.5 font-sans font-bold text-xs text-accent">
                          Ler artigo →
                        </div>
                      </div>

                    </Link>
                  </article>
                )
              })}
            </div>

          </div>
        </section>
      )}

    </main>
  )
}
