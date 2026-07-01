import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { EyebrowLabel } from '../components/ui/eyebrow-label'
import { Button } from '../components/ui/button'
import { MOCK_ARTICLES } from '../data/blogData'

// Categorias disponíveis no blog
const CATEGORIES = ['Todos', 'Gestão', 'Financeiro', 'Operacional']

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
 * Página <Blog /> — Listagem de Artigos
 * 
 * Exibe as notícias, artigos e materiais técnicos do FixYou e M33 Group.
 * Possui filtros dinâmicos de categoria e seleção de ordenação (recentes, antigos, A-Z).
 * Sem Hero Banner, iniciando com um cabeçalho limpo com padding top generoso (pt-[160px]).
 */
export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [sortBy, setSortBy] = useState('newest')
  const [visibleCount, setVisibleCount] = useState(6)

  // Reseta o limite de posts visíveis ao alterar filtros ou ordenação
  useEffect(() => {
    setVisibleCount(6)
  }, [selectedCategory, sortBy])

  // Filtra e ordena os artigos em tempo real
  const processedArticles = useMemo(() => {
    // 1. Filtrar por categoria
    let list = [...MOCK_ARTICLES]
    if (selectedCategory !== 'Todos') {
      list = list.filter((art) => art.category === selectedCategory)
    }

    // 2. Ordenar
    if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.date) - new Date(a.date))
    } else if (sortBy === 'oldest') {
      list.sort((a, b) => new Date(a.date) - new Date(b.date))
    } else if (sortBy === 'alphabetical') {
      list.sort((a, b) => a.title.localeCompare(b.title, 'pt'))
    }

    return list
  }, [selectedCategory, sortBy])

  // Artigos visíveis na página conforme a paginação (limite inicial de 6)
  const displayedArticles = useMemo(() => {
    return processedArticles.slice(0, visibleCount)
  }, [processedArticles, visibleCount])

  // Formata a data ISO para um formato mais legível
  const formatDate = (dateStr) => {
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
          
          {/* Pills de Categoria */}
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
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
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="font-sans text-sm font-semibold text-ink bg-white border border-gray-200 rounded-lg px-4 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            >
              <option value="newest">Mais recentes</option>
              <option value="oldest">Mais antigos</option>
              <option value="alphabetical">Ordem Alfabética (A-Z)</option>
            </select>
          </div>

        </div>

        {/* Grid de Artigos */}
        <motion.div
          key={`${selectedCategory}-${sortBy}`} // Força animação de reinicialização ao filtrar
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {displayedArticles.length > 0 ? (
            displayedArticles.map((article) => (
              <motion.article
                key={article.id}
                variants={cardVariants}
                className="group flex"
              >
                <Link
                  to={`/blog/${article.id}`}
                  className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 w-full"
                >
                  
                  {/* Imagem de Capa do Artigo */}
                  <div className="relative aspect-video w-full overflow-hidden bg-gray-100 shrink-0">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                      loading="lazy"
                    />
                    
                    {/* Badge da Categoria flutuando */}
                    <span className="absolute top-4 left-4 bg-accent text-white font-sans font-bold text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-md shadow-sm z-10">
                      {article.category}
                    </span>
                  </div>

                  {/* Metadados e Textos */}
                  <div className="p-6 flex flex-col flex-1">
                    
                    {/* Data de Publicação */}
                    <span className="font-sans text-xs text-body opacity-70 mb-2">
                      {formatDate(article.date)} • {article.readTime}
                    </span>

                    {/* Título do Artigo */}
                    <h3 className="font-serif font-bold text-lg md:text-xl text-ink group-hover:text-accent transition-colors duration-300 leading-snug line-clamp-2 mb-3">
                      {article.title}
                    </h3>

                    {/* Excerto / Breve Resumo */}
                    <p className="font-sans text-sm text-body leading-relaxed opacity-75 line-clamp-3 mb-6">
                      {article.excerpt}
                    </p>

                    {/* Link Link-Ler Artigo */}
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
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className="font-sans text-lg text-body">
                Nenhum artigo encontrado nesta categoria.
              </p>
            </div>
          )}
        </motion.div>

        {/* Botão Ver Mais */}
        {processedArticles.length > visibleCount && (
          <div className="flex justify-center mt-12">
            <Button
              variant="secondary"
              onClick={() => setVisibleCount((prev) => prev + 6)}
            >
              Ver mais artigos
            </Button>
          </div>
        )}

      </div>
    </main>
  )
}
