import React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Componente <AccordionItem />
 * 
 * Item individual de acordeão para ocultar/revelar conteúdo.
 * Estilo visual baseado no Figma: contornos finos de 0.5px, arredondamento de 10px,
 * hover dourado e transição de expansão suave via CSS Grid.
 * 
 * Propriedades:
 * - title: Título visível no cabeçalho
 * - icon: Componente de ícone à esquerda do título (opcional)
 * - children: Conteúdo a ser revelado
 * - isOpen: Controla se o acordeão está aberto ou fechado
 * - onClick: Handler de clique do cabeçalho
 * - className: Classes adicionais para customização do container externo
 */
export function AccordionItem({
  title,
  icon: Icon,
  customIcon,
  children,
  isOpen = false,
  onClick,
  className,
  ...props
}) {
  const renderIcon = () => {
    const IconToRender = customIcon || Icon
    if (!IconToRender) return null

    if (React.isValidElement(IconToRender)) {
      return React.cloneElement(IconToRender, {
        className: cn('w-6 h-6 shrink-0 transition-colors duration-300', IconToRender.props?.className)
      })
    }

    const IconComponent = IconToRender
    return <IconComponent className="w-6 h-6 shrink-0 transition-colors duration-300" />
  }

  return (
    <div
      className={cn('flex flex-col gap-[6px] items-start w-full relative', className)}
      {...props}
    >
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        className={cn(
          'flex items-center justify-between px-[15px] py-[10px] rounded-[10px] border-[0.5px] border-solid w-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent bg-surface-card',
          isOpen
            ? 'border-accent text-accent'
            : 'border-primary text-primary hover:border-accent hover:text-accent'
        )}
      >
        <div className="flex items-center gap-[16px] shrink">
          {renderIcon()}
          <span className="font-sans font-bold text-base text-left truncate leading-[20px]">
            {title}
          </span>
        </div>
        <ChevronDown
          className={cn(
            'w-[13.6px] h-[13.6px] shrink-0 transition-transform duration-300',
            isOpen ? 'rotate-180' : ''
          )}
        />
      </button>

      {/* Container expansível com transição CSS Grid */}
      <div
        className={cn(
          'grid transition-all duration-300 ease-in-out w-full',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        )}
      >
        <div className="overflow-hidden">
          <div className="font-sans text-base text-body leading-[20px] text-left pt-[6px] px-[15px] pb-1 select-text">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
