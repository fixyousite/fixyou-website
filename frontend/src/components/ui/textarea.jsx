import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <Textarea />
 * 
 * Textarea primitivo de formulário em estilo underline.
 * Utiliza fundo transparente, linha inferior e rótulos dourados. Altura mínima de 148px.
 * 
 * Propriedades:
 * - label: Texto do rótulo superior (caixa alta, dourado)
 * - error: Mensagem de erro que muda o contorno para vermelho destrutivo
 * - className: Classes adicionais para customização de largura ou margem
 */
export const Textarea = React.forwardRef(({
  label,
  error,
  className,
  id,
  rows = 4,
  ...props
}, ref) => {
  const textareaId = id || `textarea-${label ? label.replace(/\s+/g, '-').toLowerCase() : Math.random().toString(36).substr(2, 9)}`

  return (
    <div className={cn('flex flex-col gap-[12.5px] w-full relative', className)}>
      {label && (
        <label
          htmlFor={textareaId}
          className={cn(
            'font-sans text-[12px] font-medium uppercase tracking-[1.2px] text-left select-none transition-colors duration-300',
            error ? 'text-destructive' : 'text-accent'
          )}
        >
          {label}
        </label>
      )}
      
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        className={cn(
          'w-full bg-transparent border-b-2 border-solid text-on-dark focus:outline-none transition-colors duration-300 pb-[20px] pt-[18px] px-3 placeholder-white/40 text-[18px] font-sans font-normal resize-none min-h-[148px]',
          error 
            ? 'border-destructive focus:border-destructive' 
            : 'border-accent/30 focus:border-accent'
        )}
        {...props}
      />

      {error && (
        <span className="text-xs text-destructive text-left mt-1 font-sans font-medium transition-all duration-300 animate-in fade-in slide-in-from-top-1">
          {error}
        </span>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'
