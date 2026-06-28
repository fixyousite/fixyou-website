import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <SectionTab />
 * 
 * Botão de aba de seção interativo que exibe um eyebrow e um título.
 * Muda de fundo entre azul petróleo translúcido (inativo) e petróleo escuro principal (ativo/hover).
 * 
 * Propriedades:
 * - eyebrow: Rótulo superior curto em caixa alta (ex: "PILAR 01")
 * - title: Título da seção em fonte serifada (ex: "Outra Solução")
 * - active: Define se a aba está ativa
 * - onClick: Handler de clique do botão
 * - className: Classes adicionais para customização de layout
 */
export function SectionTab({
  eyebrow,
  title,
  active = false,
  onClick,
  className,
  ...props
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-center text-center px-6 py-[23.5px] rounded-md transition-all duration-300 select-none cursor-pointer text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
        active
          ? 'bg-primary shadow-md'
          : 'bg-[#184755]/50 backdrop-blur-[6px] hover:bg-primary',
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="font-sans font-bold text-[10px] tracking-[2px] uppercase mb-[3px] text-white/85 leading-[15px]">
          {eyebrow}
        </span>
      )}
      {title && (
        <span className="font-serif text-2xl font-semibold leading-[25px] text-white">
          {title}
        </span>
      )}
    </button>
  )
}
