import React from 'react'
import { Check } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Componente <ChecklistItem />
 * 
 * Exibe um item de lista interativo com marcador circular contendo um ícone de check.
 * No hover, o círculo preenche com o degradê dourado característico da marca
 * e o texto adjacente ganha ênfase (peso semibold e cor ink) de forma sincronizada.
 * 
 * Propriedades:
 * - children: Conteúdo textual do item da lista
 * - className: Classes adicionais para o elemento principal <li>
 */
export function ChecklistItem({ children, className, ...props }) {
  return (
    <li
      className={cn(
        'group flex items-center gap-4 cursor-default transition-all duration-300 list-none',
        className
      )}
      {...props}
    >
      {/* Marcador circular com transição */}
      <div
        className={cn(
          'w-5 h-5 rounded-full flex items-center justify-center border border-solid border-accent/30 bg-accent/10 text-accent transition-all duration-300 shrink-0',
          'group-hover:bg-gradient-to-r group-hover:from-accent group-hover:to-[#ecd073] group-hover:border-transparent group-hover:text-on-accent'
        )}
      >
        <Check className="w-3 h-3" strokeWidth={3.5} />
      </div>

      {/* Rótulo textual */}
      <span className="font-sans text-sm md:text-base text-body transition-all duration-300 group-hover:text-ink group-hover:font-semibold leading-[20px]">
        {children}
      </span>
    </li>
  )
}
