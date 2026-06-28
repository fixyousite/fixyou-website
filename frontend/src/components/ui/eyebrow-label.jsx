import React from 'react'
import { cn } from '../../utils/cn'

// Estrela de quatro pontas (glifo ✦) desenhada de forma exata e vetorial
const SparkleIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    className="w-[14px] h-[14px] shrink-0"
    {...props}
  >
    <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10C12 16.523 7.523 12 2 12c5.523 0 10-4.477 10-10z" />
  </svg>
)

/**
 * Componente <EyebrowLabel />
 * 
 * Rótulo superior de seção ("Hat") contendo o prefixo ✦ (sparkle) e texto em caixa alta dourados.
 * Transiciona dinamicamente para o azul petróleo escuro (primary) sob hover.
 * 
 * Propriedades:
 * - children: Texto da label (ex: "MÓDULOS")
 * - icon: Componente de ícone customizado (opcional, padrão é SparkleIcon)
 * - className: Classes adicionais para customização
 */
export function EyebrowLabel({
  children,
  icon: Icon = SparkleIcon,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-[8px] text-[12px] font-bold uppercase tracking-[1.2px] font-sans cursor-default transition-colors duration-300 select-none text-accent hover:text-primary',
        className
      )}
      {...props}
    >
      {Icon && (
        <Icon className="w-[14px] h-[14px] shrink-0 transition-colors duration-300" />
      )}
      <span className="leading-[16px]">
        {children}
      </span>
    </div>
  )
}
