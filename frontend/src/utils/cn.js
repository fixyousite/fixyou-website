import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * cn — combina classes condicionais (clsx) e resolve conflitos de utilitários
 * Tailwind (tailwind-merge). Use SEMPRE que compor className de componentes
 * do Design System para que overrides ganhem do default sem "classe morta".
 *
 * @param {...import('clsx').ClassValue} inputs
 * @returns {string}
 *
 * @example
 * cn('px-lg h-12 bg-accent', isActive && 'bg-accent-active', className)
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
