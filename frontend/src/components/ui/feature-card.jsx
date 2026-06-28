import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <FeatureCard />
 * 
 * Card de destaque estrutural com borda esquerda espessa de 4px e título serifado.
 * No estado inativo: borda azul petróleo (primary) e título dourado (accent).
 * No estado hover: borda dourada (accent), título azul petróleo (primary) e sombra suave.
 * 
 * Propriedades:
 * - title: Título serifado do card
 * - description: Texto de descrição curto
 * - className: Classes adicionais para customização
 */
export function FeatureCard({
  title,
  description,
  icon: Icon,
  buttonText,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'w-full bg-surface-card pl-[28px] py-4 pr-6 flex flex-col justify-center border-l-4 border-solid rounded-r-sm transition-all duration-300 border-primary hover:border-accent hover:shadow-md group select-none',
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3 mb-[8px]">
        {Icon && (
          <Icon className="w-5 h-5 text-accent group-hover:text-primary transition-colors duration-300 shrink-0" />
        )}
        {title && (
          <h3 className="font-serif text-xl font-bold leading-[28px] transition-colors duration-300 text-accent group-hover:text-primary">
            {title}
          </h3>
        )}
      </div>
      {description && (
        <p className="font-sans text-sm text-body leading-[20px]">
          {description}
        </p>
      )}
      {buttonText && (
        <div className="mt-3">
          <span className="text-sm font-sans font-bold text-accent group-hover:text-primary transition-colors duration-300 inline-flex items-center gap-1 cursor-pointer">
            {buttonText} &rarr;
          </span>
        </div>
      )}
    </div>
  )
}
