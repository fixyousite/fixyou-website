import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from './button'
import { cn } from '../../utils/cn'

/**
 * Componente <ModuleCard />
 * 
 * Card de exibição para os módulos corporativos do FixYou (CORE, NORTH, LINK).
 * Utiliza o fundo escuro primário (surface-teal) e inclui uma chamada para ação
 * obrigatória com o componente Button (variante secundária).
 * 
 * Propriedades:
 * - title: Título principal do módulo (ex: "FixYou CORE")
 * - subtitle: Resumo ou slogan curto (ex: "Governança aplicada na Gestão de Pessoas.")
 * - description: Descrição textual detalhada do recurso
 * - imageSrc: Caminho da imagem ilustrativa/mockup do topo
 * - href: URL de destino para o clique do botão (opcional)
 * - className: Classes adicionais para customização de layout
 */
export function ModuleCard({
  title,
  subtitle,
  description,
  imageSrc,
  href, // compatibilidade com href anterior
  buttonText,
  buttonHref,
  className,
  ...props
}) {
  const targetHref = buttonHref || href
  const text = buttonText || 'Saiba mais'

  const renderButton = () => (
    <Button
      variant="secondary"
      className="w-full mt-auto"
    >
      {text}
    </Button>
  )

  return (
    <div
      className={cn(
        'flex flex-col items-center text-center bg-surface-teal p-8 rounded-[10px] border border-white/10 shadow-md h-full transition-all duration-300 hover:shadow-lg hover:border-white/20 select-none relative',
        className
      )}
      {...props}
    >
      {imageSrc && (
        <div className="h-[187px] w-full flex items-center justify-center mb-6 shrink-0">
          <img
            src={imageSrc}
            alt={title}
            className="h-full w-auto object-contain"
          />
        </div>
      )}

      {title && (
        <h4 className="text-2xl font-serif font-bold text-on-dark mb-2 tracking-wide leading-[32px]">
          {title}
        </h4>
      )}

      {subtitle && (
        <p className="text-sm font-sans font-bold text-accent mb-4 uppercase tracking-[0.05em] leading-[1.2]">
          {subtitle}
        </p>
      )}

      {description && (
        <p className="text-sm text-on-dark/90 mb-8 flex-1 leading-[20px]">
          {description}
        </p>
      )}

      {targetHref ? (
        <Link to={targetHref} className="w-full mt-auto block focus:outline-none">
          {renderButton()}
        </Link>
      ) : (
        renderButton()
      )}
    </div>
  )
}
