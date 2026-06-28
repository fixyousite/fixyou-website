import React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Componente <DropdownLink />
 * 
 * Link de navegação com menu suspenso (dropdown) acionado por hover.
 * Conta com rotação suave do chevron de 180 graus.
 * 
 * Propriedades:
 * - title: Título visível na navbar
 * - items: Array de objetos { label: string, href: string }
 * - className: Classes adicionais para customização do gatilho
 */
export function DropdownLink({ title, items = [], className, triggerClassName, ...props }) {
  return (
    <div className={cn('relative group inline-block', className)} {...props}>
      {/* Gatilho (Trigger) */}
      <div
        className={cn(
          'inline-flex items-center gap-xs px-2 py-1.5 font-sans text-[15px] font-medium leading-[1.25] border-b-2 border-transparent transition-all duration-300 select-none cursor-pointer',
          'text-on-dark/90 group-hover:text-on-dark group-hover:border-accent',
          triggerClassName
        )}
      >
        <span>{title}</span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-180" />
      </div>

      {/* Menu Suspenso (Dropdown) */}
      <div className="absolute left-0 mt-1 hidden group-hover:block z-50 min-w-[180px] bg-surface-card rounded-md shadow-lg border border-hairline/50 p-2 transition-all duration-300">
        <ul className="flex flex-col gap-[2px]">
          {items.map((item, index) => (
            <li key={index}>
              <a
                href={item.href || '#'}
                className="w-full px-4 py-2.5 flex items-center text-sm font-sans font-medium text-body rounded-sm transition-all duration-300 hover:bg-surface-muted hover:text-accent select-none"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
