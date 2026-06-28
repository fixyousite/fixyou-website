import React from 'react'
import { TableCheck } from './table-check'
import { cn } from '../../utils/cn'

/**
 * Componente <TableRow />
 * 
 * Representa uma linha de comparação dentro da tabela de módulos do FixYou.
 * Ocupa a largura inteira (w-full) e alinha as colunas comparativas perfeitamente:
 * - Coluna 1: Título da funcionalidade (corpo de texto DM Sans)
 * - Coluna 2 (CORE): Checkmark success (verde) ou traço neutro, fundo verde translúcido
 * - Coluna 3 (NORTH): Checkmark info (azul) ou traço neutro, fundo azul translúcido
 * - Coluna 4 (LINK): Checkmark accent (dourado) ou traço neutro, fundo dourado translúcido
 * 
 * Propriedades:
 * - label: Nome/título da funcionalidade
 * - checks: Array de 3 posições (ex: ['success', null, 'accent']) correspondente a cada módulo
 * - className: Classes adicionais para customização
 */
export function TableRow({
  label,
  checks = [null, null, null],
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-[1fr_76px_76px_76px] items-stretch border-b border-hairline/30 w-full',
        className
      )}
      {...props}
    >
      {/* Coluna 1: Rótulo de texto da funcionalidade */}
      <div className="flex items-center py-3.5 pr-4 text-left">
        <span className="font-sans font-medium text-base text-ink opacity-75 leading-tight">
          {label}
        </span>
      </div>

      {/* Coluna 2: CORE (Sucesso/Verde) */}
      <div className="bg-[rgba(4,52,44,0.02)] border-l border-hairline/30 flex items-center justify-center w-[76px] py-3.5">
        {checks[0] && (checks[0] === 'success' || checks[0] === 'info' || checks[0] === 'accent') ? (
          <TableCheck variant={checks[0]} />
        ) : (
          <span className="text-muted/40 font-bold select-none" aria-hidden="true">—</span>
        )}
      </div>

      {/* Coluna 3: NORTH (Info/Azul) */}
      <div className="bg-[rgba(12,26,46,0.02)] border-l border-hairline/30 flex items-center justify-center w-[76px] py-3.5">
        {checks[1] && (checks[1] === 'success' || checks[1] === 'info' || checks[1] === 'accent') ? (
          <TableCheck variant={checks[1]} />
        ) : (
          <span className="text-muted/40 font-bold select-none" aria-hidden="true">—</span>
        )}
      </div>

      {/* Coluna 4: LINK (Destaque/Dourado) */}
      <div className="bg-[rgba(26,10,4,0.02)] border-l border-hairline/30 flex items-center justify-center w-[76px] py-3.5">
        {checks[2] && (checks[2] === 'success' || checks[2] === 'info' || checks[2] === 'accent') ? (
          <TableCheck variant={checks[2]} />
        ) : (
          <span className="text-muted/40 font-bold select-none" aria-hidden="true">—</span>
        )}
      </div>
    </div>
  )
}
