import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <Hat />
 * 
 * Tag de pilar interativa (ex: "PILAR 01").
 * Polimórfica (suporta ser renderizada como 'span', 'button', 'a', etc.).
 * Apresenta bordas e texto dourados e vira preenchida no hover.
 * 
 * Propriedades:
 * - children: Conteúdo de texto da tag
 * - className: Classes adicionais para customização
 * - as: Elemento HTML a ser renderizado (padrão 'span')
 */
export function Hat({ children, className, as: Component = 'span', ...props }) {
  const isInteractive = Component === 'button' || Component === 'a'

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center rounded-full border px-[17px] py-[7px] text-xs font-bold uppercase tracking-[0.3em] font-sans transition-all duration-300 select-none',
        'border-accent text-accent bg-transparent',
        'hover:bg-accent hover:text-on-accent hover:border-accent',
        isInteractive && 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
