import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../components/ui/eyebrow-label'
import { Button } from '../components/ui/button'
import { client, urlFor } from '../lib/sanity'

// GROQ: posts com categorias resolvidas para um array de títulos (string),
// facilitando o filtro por Pill e o badge do card.
const POSTS_QUERY = `*[_type == "post"]{
  _id,
  title,
  "slug": slug.current,
  authorName,
  authorRole,
  publishedAt,
  readTime,
  excerpt,
  mainImage,
  "categories": categories[]->title
}`

// GROQ: todas as categorias criadas pelo cliente no CMS (ordem alfabética).
const CATEGORIES_QUERY = `*[_type == "category"] | order(title asc){
  _id,
  title,
  "slug": slug.current
}`

// Variantes do container do Grid (Framer Motion)
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

// Variantes dos Cards de Artigo
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 16,
    },
  },
}

/**
 * Página <Blog /> — Listagem de Artigos (dados reais via Sanity CMS)
 *
 * Consome posts e categorias do Sanity. Categorias geram os Pills dinamicamente
 * (o cliente pode criar quantas quiser no CMS). Suporta ordenação (recentes,
 * antigos, A-Z) e paginação incremental ("Ver mais", +6 por vez).
 * Sem Hero Banner, iniciando com um cabeçalho limpo com padding top generoso.
 */
export default function Blog() {
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [sortOrder, setSortOrder] = useState('newest')
  const [visibleCount, setVisibleCount] = useState(6)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Busca posts e categorias do Sanity ao montar a página
  useEffect(() => {
    let active = true
    setLoading(true)

    Promise.all([client.fetch(POSTS_QUERY), client.fetch(CATEGORIES_QUERY)])
      .then(([postsData, categoriesData]) => {
        if (!active) return
        setPosts(postsData || [])
        setCategories(categoriesData || [])
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        console.error('Erro ao buscar conteúdo do Sanity:', err)
        setError('Não foi possível carregar os artigos no momento.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  // Pills: "Todos" + categorias vindas do banco (dinâmicas)
  const pills = useMemo(
    () => ['Todos', ...categories.map((cat) => cat.title)],
    [categories]
  )

  // Reseta o limite de posts visíveis ao alterar filtros ou ordenação
  useEffect(() => {
    setVisibleCount(6)
  }, [activeCategory, sortOrder])

  // Filtra e ordena os posts em tempo real
  const filteredPosts = useMemo(() => {
    // 1. Filtrar por categoria (um post pode ter várias categorias)
    let list = [...posts]
    if (activeCategory !== 'Todos') {
      list = list.filter((post) =>
        (post.categories || []).includes(activeCategory)
      )
    }

    // 2. Ordenar
    if (sortOrder === 'newest') {
      list.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    } else if (sortOrder === 'oldest') {
      list.sort((a, b) => new Date(a.publishedAt) - new Date(b.publishedAt))
    } else if (sortOrder === 'alphabetical') {
      list.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'pt'))
    }

    return list
  }, [posts, activeCategory, sortOrder])

  // Posts visíveis conforme a paginação (limite inicial de 6)
  const displayedPosts = useMemo(
    () => filteredPosts.slice(0, visibleCount),
    [filteredPosts, visibleCount]
  )

  // Formata a data ISO para um formato legível em pt-BR
  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateStr).toLocaleDateString('pt-BR', options)
  }

  return (
    <main className="w-full bg-[#fafafa] min-h-screen pt-32 pb-24 md:pt-40 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Cabeçalho do Blog */}
        <div className="text-left mb-12 md:mb-16">
          <EyebrowLabel>CONTEÚDO</EyebrowLabel>
          <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl text-ink mt-4 leading-tight">
            Insights e Artigos
          </h1>
          <p className="font-sans text-lg text-body mt-4 max-w-2xl leading-relaxed">
            Explorar tendências em gestão de escalas médicas, soluções financeiras corporativas, prevenção à saúde do colaborador e compliance com a NR-1.
          </p>
        </div>

        {/* Barra de Ferramentas (Filtros + Ordenação) */}
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between border-b border-gray-200 pb-8 mb-12">

          {/* Pills de Categoria (dinâmicos, vindos do CMS) */}
          <div className="flex flex-wrap gap-2.5">
            {pills.map((cat) => {
              const isSelected = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full font-sans font-semibold text-sm transition-all duration-300 ${
                    isSelected
                      ? 'bg-accent text-white shadow-md shadow-accent/25 border-transparent'
                      : 'bg-white text-body border border-gray-200 hover:border-accent hover:text-accent'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Select de Ordenação */}
          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <span className="font-sans text-sm font-semibold text-body whitespace-nowrap">
              Ordenar por:
            </span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="font-sans text-sm font-semibold text-ink bg-white border border-gray-200 rounded-lg px-4 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            >
              <option value="newest">Mais recentes</option>
              <option value="oldest">Mais antigos</option>
              <option value="alphabetical">Ordem Alfabética (A-Z)</option>
            </select>
          </div>

        </div>

        {/* Estados de carregamento / erro */}
        {loading && (
          <div className="py-16 text-center">
            <p className="font-sans text-lg text-body">Carregando artigos…</p>
          </div>
        )}

        {!loading && error && (
          <div className="py-16 text-center">
            <p className="font-sans text-lg text-red-600">{error}</p>
          </div>
        )}

        {/* Grid de Artigos */}
        {!loading && !error && (
          <motion.div
            key={`${activeCategory}-${sortOrder}`} // Reinicia a animação ao filtrar/ordenar
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {displayedPosts.length > 0 ? (
              displayedPosts.map((post) => {
                const cover = post.mainImage
                  ? urlFor(post.mainImage).width(800).height(450).fit('crop').url()
                  : null
                const primaryCategory = post.categories?.[0]

                return (
                  <motion.article
                    key={post._id}
                    variants={cardVariants}
                    className="group flex"
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 w-full"
                    >

                      {/* Imagem de Capa do Artigo */}
                      <div className="relative aspect-video w-full overflow-hidden bg-gray-100 shrink-0">
                        {cover ? (
                          <img
                            src={cover}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 text-gray-400 font-serif text-2xl">
                            FixYou
                          </div>
                        )}

                        {/* Badge da Categoria flutuando */}
                        {primaryCategory && (
                          <span className="absolute top-4 left-4 bg-accent text-white font-sans font-bold text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-md shadow-sm z-10">
                            {primaryCategory}
                          </span>
                        )}
                      </div>

                      {/* Metadados e Textos */}
                      <div className="p-6 flex flex-col flex-1">

                        {/* Data de Publicação • Tempo de leitura */}
                        <span className="font-sans text-xs text-body opacity-70 mb-2">
                          {formatDate(post.publishedAt)}
                          {post.readTime ? ` • ${post.readTime} min de leitura` : ''}
                        </span>

                        {/* Título do Artigo */}
                        <h3 className="font-serif font-bold text-lg md:text-xl text-ink group-hover:text-accent transition-colors duration-300 leading-snug line-clamp-2 mb-3">
                          {post.title}
                        </h3>

                        {/* Excerto / Breve Resumo */}
                        <p className="font-sans text-sm text-body leading-relaxed opacity-75 line-clamp-3 mb-6">
                          {post.excerpt}
                        </p>

                        {/* Link — Ler Artigo */}
                        <div className="mt-auto flex items-center gap-1.5 font-sans font-bold text-sm text-accent group-hover:underline">
                          Ler artigo
                          <svg
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        </div>

                      </div>

                    </Link>
                  </motion.article>
                )
              })
            ) : (
              <div className="col-span-full py-16 text-center">
                <p className="font-sans text-lg text-body">
                  Nenhum artigo encontrado nesta categoria.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Botão Ver Mais (paginação incremental) */}
        {!loading && !error && filteredPosts.length > visibleCount && (
          <div className="flex justify-center mt-12">
            <Button
              variant="secondary"
              onClick={() => setVisibleCount((prev) => prev + 6)}
            >
              Ver mais
            </Button>
          </div>
        )}

      </div>
    </main>
  )
}
