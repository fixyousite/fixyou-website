import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <Divider />
 * 
 * Separador estrutural curto de 48px por 3px com pontas arredondadas.
 * Utiliza o tom hairline-gold dourado de assinatura do FixYou.
 * Oculto da árvore de acessibilidade por ser puramente estético (aria-hidden="true").
 * 
 * Propriedades:
 * - className: Classes adicionais para margem, alinhamento ou posicionamento
 */
export function Divider({ className, ...props }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'w-12 h-[3px] bg-hairline-gold rounded-full shrink-0',
        className
      )}
      {...props}
    />
  )
}
