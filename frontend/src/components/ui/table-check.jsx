import React from 'react'
import { Check } from 'lucide-react'
import { cn } from '../../utils/cn'

const variantStyles = {
  success: 'bg-success-soft text-success',
  info: 'bg-primary-bright/10 text-primary-bright',
  accent: 'bg-accent/10 text-accent',
}

/**
 * Componente <TableCheck />
 * 
 * Marcador de checkmark circular (24px) para uso em tabelas comparativas de recursos.
 * Disponível em três variantes de cor: success (verde), info (azul) e accent (dourado).
 * 
 * Propriedades:
 * - variant: Variantes de cor do círculo ("success" | "info" | "accent", padrão "success")
 * - className: Classes adicionais para customização de posicionamento
 */
export function TableCheck({ variant = 'success', className, ...props }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center w-6 h-6 rounded-full shrink-0 select-none',
        variantStyles[variant] || variantStyles.success,
        className
      )}
      {...props}
    >
      <Check className="w-3 h-3" strokeWidth={3.5} />
    </div>
  )
}
