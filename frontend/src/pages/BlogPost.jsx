import React, { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { MOCK_ARTICLES } from '../data/blogData'
import { Button } from '../components/ui/button'


/**
 * Página <BlogPost /> — Detalhe / Leitura de Artigo do Blog
 * 
 * Exibe o conteúdo completo do artigo com cabeçalho editorial centralizado,
 * autor com foto, imagem de destaque e texto em formato focado para leitura (medium-like).
 * Na base, exibe 3 artigos relacionados.
 */
export default function BlogPost() {
  const { id } = useParams()

  // Encontra o artigo correspondente ao ID na URL
  const article = MOCK_ARTICLES.find((art) => art.id === id)

  // Rola para o topo automaticamente sempre que carregar um novo artigo
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  // Se o artigo não for encontrado
  if (!article) {
    return (
      <main className="w-full bg-[#fafafa] pt-32 pb-24 md:pt-40 text-center">
        <div className="container mx-auto px-6 max-w-lg flex flex-col items-center">
          <h2 className="font-serif text-3xl font-bold text-ink mb-4">Artigo não encontrado</h2>
          <p className="font-sans text-body mb-8">
            O artigo solicitado não existe ou foi removido.
          </p>
          <Link to="/blog">
            <Button variant="primary" icon={ArrowLeft}>Voltar ao Blog</Button>
          </Link>
        </div>
      </main>
    )
  }

  // Artigos Relacionados (filtra o atual e pega até 3)
  const relatedArticles = MOCK_ARTICLES.filter((art) => art.id !== id).slice(0, 3)

  // Formata a data ISO para um formato amigável
  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateStr).toLocaleDateString('pt-BR', options)
  }

  return (
    <main className="w-full bg-white pt-32 md:pt-40">
      
      {/* Botão de Voltar ao Blog (Controle superior flutuante) */}
      <div className="container mx-auto px-6 max-w-3xl mb-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-sans font-bold text-sm text-accent hover:underline group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Voltar para todos os artigos
        </Link>
      </div>

      {/* Cabeçalho do Artigo (Centralizado e Focado) */}
      <header className="container mx-auto px-6 max-w-3xl text-center">
        
        {/* Categoria */}
        <span className="inline-block bg-accent/10 text-accent font-sans font-bold text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-md mb-6 shadow-sm">
          {article.category}
        </span>

        {/* Título Principal */}
        <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[46px] leading-[1.15] text-ink mb-6">
          {article.title}
        </h1>

        {/* Data e Tempo de Leitura */}
        <p className="font-sans text-sm text-body opacity-70 mb-8">
          Publicado em {formatDate(article.date)} • {article.readTime}
        </p>


      </header>

      {/* Hero Image Principal */}
      <section className="container mx-auto px-6 max-w-5xl my-10 md:my-14">
        <div className="w-full aspect-[21/9] min-h-[300px] md:min-h-[460px] overflow-hidden rounded-2xl shadow-lg border border-gray-100">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover select-none pointer-events-none"
          />
        </div>
      </section>

      {/* Corpo de Texto (Estilo Editorial Premium) */}
      <article className="container mx-auto px-6 max-w-3xl">
        <div 
          className="blog-content font-sans text-base md:text-[18px] text-ink/90 leading-relaxed space-y-6 pb-20"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>

      {/* Rodapé: Artigos Relacionados */}
      {relatedArticles.length > 0 && (
        <section className="w-full py-16 md:py-20 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-6 max-w-7xl">
            
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-ink mb-10 text-center md:text-left">
              Continue lendo
            </h2>

            {/* Grid de Cards Relacionados */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((relArt) => (
                <article key={relArt.id} className="group flex">
                  <Link
                    to={`/blog/${relArt.id}`}
                    className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 w-full"
                  >
                    
                    {/* Imagem de Capa do Relacionado */}
                    <div className="relative aspect-video w-full overflow-hidden bg-gray-100 shrink-0">
                      <img
                        src={relArt.imageUrl}
                        alt={relArt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none pointer-events-none"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 bg-accent text-white font-sans font-bold text-[9px] uppercase tracking-wider px-2 py-1 rounded shadow-sm z-10">
                        {relArt.category}
                      </span>
                    </div>

                    {/* Metadados e Título */}
                    <div className="p-5 flex flex-col flex-1">
                      <span className="font-sans text-[11px] text-body opacity-70 mb-2">
                        {formatDate(relArt.date)}
                      </span>
                      <h3 className="font-serif font-bold text-base md:text-lg text-ink group-hover:text-accent transition-colors duration-300 leading-snug line-clamp-2 mb-4">
                        {relArt.title}
                      </h3>
                      <div className="mt-auto flex items-center gap-1.5 font-sans font-bold text-xs text-accent">
                        Ler artigo →
                      </div>
                    </div>

                  </Link>
                </article>
              ))}
            </div>

          </div>
        </section>
      )}

    </main>
  )
}
