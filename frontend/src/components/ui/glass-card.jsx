import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <GlassCard />
 * 
 * Card informativo com efeito glassmorphism (vidro translúcido).
 * Utiliza o desfoque de fundo (backdrop-blur) e bordas sutis sobre fundo escuro.
 * 
 * Propriedades:
 * - eyebrow: Rótulo curto superior em caixa alta dourada (ex: "O QUE É")
 * - description: Texto de descrição principal (claro, de alto contraste)
 * - className: Classes adicionais para customização
 */
export function GlassCard({ eyebrow, description, className, ...props }) {
  return (
    <div
      className={cn(
        'flex flex-col gap-[15px] items-start justify-center p-[33px] rounded-md border border-white/5 bg-[#121315]/40 backdrop-blur-[8px] relative text-left w-full',
        className
      )}
      {...props}
    >
      {eyebrow && (
        <div className="flex flex-col gap-[4px] items-start w-full">
          <span className="font-sans font-semibold text-xs text-accent uppercase tracking-[0.2em] leading-[16px] select-none">
            {eyebrow}
          </span>
          <div className="bg-accent h-[2px] w-[32px]" aria-hidden="true" />
        </div>
      )}
      {description && (
        <div className="opacity-90 w-full">
          {typeof description === 'string' ? (
            <p className="font-sans text-base text-white leading-[22.75px]">
              {description}
            </p>
          ) : (
            <div className="font-sans text-base text-white leading-[22.75px]">
              {description}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
