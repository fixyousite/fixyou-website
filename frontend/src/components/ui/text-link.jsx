import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <TextLink />
 * 
 * Link de texto usado principalmente para a navegação (nav-link).
 * Apresenta uma borda inferior dourada no hover e ativação.
 * 
 * Propriedades:
 * - children: Conteúdo do link
 * - href: Endereço de destino (padrão '#')
 * - active: Define se o link está no estado ativo
 * - className: Classes adicionais para customização de cores/layout
 */
export function TextLink({
  children,
  href = '#',
  active = false,
  className,
  ...props
}) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center px-2 py-1.5 font-sans text-[15px] font-medium leading-[1.25] border-b-2 border-transparent transition-all duration-300 select-none',
        active
          ? 'text-accent border-accent'
          : 'text-on-dark/90 hover:text-on-dark hover:border-accent',
        className
      )}
      {...props}
    >
      {children}
    </a>
  )
}
