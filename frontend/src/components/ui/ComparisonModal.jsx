import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import { TableCheck } from './table-check'

const COMPARISON_DATA = [
  {
    category: "HOME & INSTITUIÇÃO",
    items: [
      { name: "Gestão Passado, Presente e Futuro", core: true, north: false, link: false },
      { name: "Cadastro de Unidades, Departamento e Setores", core: true, north: false, link: false },
      { name: "Vínculos e acessos de Gestores", core: true, north: false, link: false },
    ]
  },
  {
    category: "PROFISSIONAIS",
    items: [
      { name: "Cadastro de Profissionais", core: true, north: false, link: false },
      { name: "Gestão de Qualificações", core: true, north: false, link: false },
      { name: "Gestão de Preferências", core: true, north: false, link: false },
      { name: "Vínculos e acessos dos Profissionais", core: true, north: false, link: false },
      { name: "Gestão da Remuneração Fixa", core: false, north: true, link: false },
      { name: "Gestão da Remuneração Variável", core: false, north: true, link: false },
    ]
  },
  {
    category: "PLANO OPERATIVO",
    items: [
      { name: "Navegação por Unidades, Departamento e Setores", core: true, north: false, link: false },
      { name: "Planejamento de posições do Plano Operativo", core: true, north: false, link: false },
      { name: "Permissão para Troca de Escala", core: true, north: false, link: false },
      { name: "Edição dos Requisitos do Gestor (obrigatórios e desejáveis)", core: true, north: false, link: false },
      { name: "Edição da Remuneração Variável por posição", core: false, north: true, link: false },
    ]
  },
  {
    category: "ESCALA",
    items: [
      { name: "Planejamento e Gestão de Escala", core: true, north: false, link: false },
      { name: "Publicação de Escala", core: true, north: false, link: false },
    ]
  },
  {
    category: "GESTÃO DA PRESENÇA",
    items: [
      { name: "Tratamento Inteligente dos Registros", core: true, north: false, link: false },
      { name: "Histórico de Edições", core: true, north: false, link: false },
      { name: "Gestão de Banco de Horas", core: false, north: false, link: true },
      { name: "Assinatura Digital de folha", core: false, north: false, link: true },
      { name: "Gestão do Profissional — experiência CLT além do MTE", core: false, north: false, link: true },
    ]
  },
  {
    category: "SOLUÇÃO FINANCEIRA",
    items: [
      { name: "Customização Ciclo de Pagamentos e Congelamento", core: false, north: true, link: false },
      { name: "Personalização de Regras Financeiras", core: false, north: true, link: false },
      { name: "Gestão de Pagamentos Normais", core: false, north: true, link: false },
      { name: "Gestão das Antecipações Financeiras", core: false, north: true, link: false },
    ]
  },
  {
    category: "MAPA & INTELIGÊNCIA",
    items: [
      { name: "Visualização das Posições em Tempo Real", core: false, north: false, link: true },
      { name: "Algoritmos Inteligentes", core: false, north: false, link: true },
      { name: "Alertas Operacionais", core: false, north: false, link: true },
    ]
  },
  {
    category: "RELATÓRIOS",
    items: [
      { name: "Relatórios Essenciais", core: true, north: false, link: false },
      { name: "Relatórios Financeiros", core: false, north: true, link: false },
      { name: "Relatórios Avançados", core: false, north: false, link: true },
    ]
  },
  {
    category: "MAPEAMENTO DE DRPS - DIAGNÓSTICO DE RISCOS PSICOSSOCIAIS - NR1",
    items: [
      { name: "Solução de Mapeamento de Saúde Mental e NR-1", core: false, north: false, link: true },
      { name: "Regras Operacionais por grupos e ACTs", core: false, north: false, link: true },
    ]
  }
];

/**
 * Componente <ComparisonModal />
 * 
 * Exibe a tabela de comparação detalhada entre CORE, NORTH e LINK.
 * Conta com transição Framer Motion, bloqueio de scroll no body quando ativo,
 * tabela responsiva com cabeçalho sticky e TableCheck reutilizado.
 */
export function ComparisonModal({ isOpen, onClose }) {
  // Impede a rolagem do body quando o modal está aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Escuta tecla Escape para fechar o modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // Função auxiliar para renderizar o Checkmark correspondente ou traço sutil
  const renderCheckCell = (hasFeature, variant) => {
    if (hasFeature) {
      return (
        <div className="flex justify-center items-center">
          <TableCheck variant={variant} />
        </div>
      )
    }
    return <span className="text-gray-300 font-bold select-none">—</span>
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
          
          {/* Backdrop (Fundo escurecido translúcido) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Container do Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative z-10 w-full max-w-5xl bg-white rounded-xl shadow-2xl overflow-hidden max-h-[90vh] md:max-h-[85vh] flex flex-col border border-gray-100"
          >
            
            {/* Header do Modal */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50">
              <div>
                <h3 className="font-serif font-bold text-xl md:text-2xl text-ink">
                  Comparativo de Módulos
                </h3>
                <p className="font-sans text-xs md:text-sm text-body mt-1">
                  Compare as features e entregas de cada solução da plataforma FixYou.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-body hover:text-ink hover:bg-gray-100 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Corpo / Tabela com Rolagem */}
            <div className="flex-1 overflow-auto p-4 md:p-6">
              <div className="w-full overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
                <table className="w-full table-auto border-collapse text-left bg-white min-w-[700px]">
                  
                  {/* Cabeçalho Sticky da Tabela */}
                  <thead>
                    <tr className="bg-[#184755] text-white">
                      <th className="sticky top-0 z-20 bg-[#184755] px-6 py-4 font-sans font-semibold text-sm w-[40%]">
                        Funcionalidades
                      </th>
                      <th className="sticky top-0 z-20 bg-[#184755] px-4 py-4 text-center font-sans font-semibold text-sm w-[20%]">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-[10px] uppercase tracking-wider text-green-300 font-bold">Módulo</span>
                          <span className="font-serif text-base font-bold">FixYou CORE</span>
                        </div>
                      </th>
                      <th className="sticky top-0 z-20 bg-[#184755] px-4 py-4 text-center font-sans font-semibold text-sm w-[20%]">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-[10px] uppercase tracking-wider text-blue-300 font-bold">Módulo</span>
                          <span className="font-serif text-base font-bold">FixYou NORTH</span>
                        </div>
                      </th>
                      <th className="sticky top-0 z-20 bg-[#184755] px-4 py-4 text-center font-sans font-semibold text-sm w-[20%]">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-[10px] uppercase tracking-wider text-yellow-300 font-bold">Módulo</span>
                          <span className="font-serif text-base font-bold">FixYou LINK</span>
                        </div>
                      </th>
                    </tr>
                  </thead>

                  {/* Corpo da Tabela */}
                  <tbody className="divide-y divide-gray-200">
                    {COMPARISON_DATA.map((cat, catIdx) => (
                      <React.Fragment key={catIdx}>
                        
                        {/* Linha de Categoria */}
                        <tr className="bg-gray-50">
                          <td colSpan={4} className="px-6 py-3 font-sans font-bold text-xs tracking-wider text-accent uppercase">
                            {cat.category}
                          </td>
                        </tr>

                        {/* Linhas de Itens */}
                        {cat.items.map((item, itemIdx) => (
                          <tr key={itemIdx} className="hover:bg-gray-50/50 transition-colors odd:bg-white even:bg-gray-50/20">
                            
                            {/* Nome da Funcionalidade */}
                            <td className="px-6 py-4 font-sans font-medium text-sm text-ink leading-relaxed">
                              {item.name}
                            </td>

                            {/* CORE Check */}
                            <td className="px-4 py-4 text-center border-l border-gray-100 bg-green-50/5">
                              {renderCheckCell(item.core, 'success')}
                            </td>

                            {/* NORTH Check */}
                            <td className="px-4 py-4 text-center border-l border-gray-100 bg-blue-50/5">
                              {renderCheckCell(item.north, 'info')}
                            </td>

                            {/* LINK Check */}
                            <td className="px-4 py-4 text-center border-l border-gray-100 bg-amber-50/5">
                              {renderCheckCell(item.link, 'accent')}
                            </td>

                          </tr>
                        ))}

                      </React.Fragment>
                    ))}
                  </tbody>

                </table>
              </div>
            </div>

            {/* Footer do Modal */}
            <div className="flex items-center justify-end px-6 py-4 border-t border-gray-100 bg-gray-50 gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 text-body hover:text-ink bg-white rounded-lg font-sans font-semibold text-sm transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Fechar
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
