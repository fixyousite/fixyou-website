import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <ValueCard />
 * 
 * Exibe um card representativo de valor corporativo da empresa (Projeto ÉGIDE).
 * Apresenta um badge no topo com a letra do valor centralizada e tipografia em sans-serif.
 * 
 * Propriedades:
 * - letter: Letra em destaque (ex: "É")
 * - title: Título do valor (ex: "Ética")
 * - description: Descrição curta do significado do valor
 * - className: Classes adicionais para customização
 */
export function ValueCard({
  letter,
  title,
  description,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'flex flex-col bg-surface-card p-6 pb-8 rounded-[15px] shadow-sm hover:shadow-md transition-all duration-300 items-start gap-[32px] w-full border border-hairline/30',
        className
      )}
      {...props}
    >
      {/* Badge da Letra */}
      {letter && (
        <div
          className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center text-accent font-bold text-xl shrink-0 select-none"
          aria-hidden="true"
        >
          {letter}
        </div>
      )}

      {/* Conteúdo Textual */}
      <div className="flex flex-col gap-4 items-start w-full">
        {title && (
          <h4 className="font-sans text-[20px] font-semibold text-primary leading-[1.2]">
            {title}
          </h4>
        )}
        {description && (
          <p className="font-sans text-sm md:text-base text-body/90 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
