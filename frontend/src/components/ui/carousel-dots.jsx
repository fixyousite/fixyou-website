import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <CarouselDots />
 * 
 * Indicador de paginação (bullets/dots) para carrosséis e sliders.
 * Apresenta círculos de 12px de tamanho com transição suave de cores.
 * 
 * Propriedades:
 * - total: Número total de slides/dots
 * - activeIndex: Índice do slide atualmente ativo (0-indexed)
 * - onDotClick: Função callback disparada ao clicar em um dot, recebendo o índice clicado
 * - className: Classes adicionais para customização de layout do container
 */
export function CarouselDots({
  total = 0,
  activeIndex = 0,
  onDotClick,
  className,
  ...props
}) {
  if (total <= 0) return null

  return (
    <div
      className={cn('flex items-center gap-[12px]', className)}
      {...props}
    >
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === activeIndex

        return (
          <button
            key={index}
            type="button"
            onClick={() => onDotClick && onDotClick(index)}
            aria-label={`Ir para o slide ${index + 1}`}
            aria-current={isActive ? 'true' : 'false'}
            className={cn(
              'w-3 h-3 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary',
              isActive
                ? 'bg-accent shadow-[0_0_12px_rgba(234,195,51,0.5)]'
                : 'bg-muted hover:bg-muted/80'
            )}
          />
        )
      })}
    </div>
  )
}
