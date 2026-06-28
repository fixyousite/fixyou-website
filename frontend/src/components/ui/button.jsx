import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <Button />
 * 
 * Componente principal de ação do design system do FixYou.
 * Traduz a disciplina visual do ouro (#d8a020) como única voltagem de ação.
 * 
 * Propriedades:
 * - children: Conteúdo de texto do botão
 * - className: Classes adicionais para customização
 * - variant: Variante do botão ('primary' | 'secondary')
 * - size: Tamanho do botão ('md' | 'sm')
 * - icon: Componente de ícone (ex: ArrowRight) ou elemento JSX (ex: <ArrowRight />)
 * - disabled: Desabilita interações (com opacidade reduzida)
 */
export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  icon,
  disabled,
  ...props
}) {
  const baseClasses = cn(
    'inline-flex items-center justify-center font-sans font-semibold transition-all duration-300',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary',
    'group select-none relative overflow-visible'
  )

  const variantClasses = {
    primary: cn(
      'bg-accent-hover text-on-accent border-transparent rounded-sm',
      'before:absolute before:inset-0 before:bg-gradient-to-r before:from-accent before:to-[#ecd073] before:rounded-sm before:transition-opacity before:duration-300 before:z-0',
      'hover:before:opacity-0 hover:shadow-[0_0_15.7px_rgba(224,192,66,0.6)]',
      'active:bg-accent-active active:shadow-none',
      disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
    ),
    secondary: cn(
      'bg-accent/15 text-accent border-transparent rounded-md',
      'hover:bg-accent-hover hover:text-on-accent hover:shadow-[0_0_24px_rgba(224,192,66,0.6)]',
      'active:bg-accent-active active:text-on-accent',
      disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
    ),
  }

  const sizeClasses = {
    md: 'text-base leading-tight h-12 px-lg py-[14px] gap-md',
    sm: 'text-sm leading-tight h-10 px-md py-[10px] gap-sm',
  }

  const renderIcon = () => {
    if (!icon) return null

    const iconClasses = 'h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-rotate-45 relative z-10'

    // Se for um elemento React (ex: <ArrowRight />)
    if (React.isValidElement(icon)) {
      return React.cloneElement(icon, {
        className: cn(iconClasses, icon.props?.className),
      })
    }

    // Caso seja passado como referência de componente (ex: icon={ArrowRight})
    const IconComponent = icon
    return <IconComponent className={iconClasses} />
  }

  return (
    <button
      type="button"
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {renderIcon()}
    </button>
  )
}
