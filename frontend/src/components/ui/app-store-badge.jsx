import React from 'react'
import { cn } from '../../utils/cn'

// Apple App Store Badge SVG Interno
function AppleBadgeSvg() {
  return (
    <svg
      viewBox="0 0 120 40"
      className="h-10 w-auto select-none shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fundo Preto com Borda Fina */}
      <rect width="120" height="40" rx="6" fill="#000000" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" />
      
      {/* Logo Apple Vetorial */}
      <g transform="translate(10, 8) scale(1.05)">
        <path
          fill="#FFFFFF"
          d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.58 2.95-1.39"
        />
      </g>

      {/* Textos */}
      <text
        x="42"
        y="15"
        fill="#FFFFFF"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="0.2px"
      >
        Download on the
      </text>
      <text
        x="42"
        y="29"
        fill="#FFFFFF"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
        fontSize="13.5"
        fontWeight="600"
        letterSpacing="-0.3px"
      >
        App Store
      </text>
    </svg>
  )
}

// Google Play Store Badge SVG Interno
function GoogleBadgeSvg() {
  return (
    <svg
      viewBox="0 0 135 40"
      className="h-10 w-auto select-none shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fundo Preto com Borda Fina */}
      <rect width="135" height="40" rx="6" fill="#000000" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" />

      {/* Logo Google Play Vetorial de 4 Triângulos */}
      <g transform="translate(10, 8) scale(1.15)">
        <path d="M3.2 2 C3 2.2 2.9 2.6 2.9 3.1 L2.9 20.9 C2.9 21.4 3 21.8 3.2 22 L13.1 12 Z" fill="#00C3FF"/>
        <path d="M16.4 15.3 L13.1 12 L3.2 22 C3.5 22.3 4.1 22.3 4.8 21.9 L16.4 15.3 Z" fill="#FF3366"/>
        <path d="M16.4 8.7 L4.8 2.1 C4.1 1.7 3.5 1.7 3.2 2 L13.1 12 L16.4 8.7 Z" fill="#48FF48"/>
        <path d="M19.7 10.6 C20.3 11 20.6 11.5 20.6 12 C20.6 12.5 20.3 13 19.7 13.4 L16.4 15.3 L13.1 12 L16.4 8.7 L19.7 10.6 Z" fill="#FFD000"/>
      </g>

      {/* Textos */}
      <text
        x="44"
        y="14"
        fill="#FFFFFF"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
        fontSize="7"
        fontWeight="700"
        letterSpacing="0.8px"
      >
        GET IT ON
      </text>
      <text
        x="44"
        y="29"
        fill="#FFFFFF"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
        fontSize="13.5"
        fontWeight="600"
        letterSpacing="-0.2px"
      >
        Google Play
      </text>
    </svg>
  )
}

// Web App Badge SVG Interno (versão web para o Gestor)
function WebBadgeSvg() {
  return (
    <svg
      viewBox="0 0 135 40"
      className="h-10 w-auto select-none shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fundo Preto com Borda Fina */}
      <rect width="135" height="40" rx="6" fill="#000000" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.8" />

      {/* Ícone de Globo Vetorial */}
      <g
        transform="translate(11, 8)"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="9.5" />
        <ellipse cx="12" cy="12" rx="4" ry="9.5" />
        <line x1="2.5" y1="12" x2="21.5" y2="12" />
        <line x1="4.2" y1="6.5" x2="19.8" y2="6.5" />
        <line x1="4.2" y1="17.5" x2="19.8" y2="17.5" />
      </g>

      {/* Textos */}
      <text
        x="44"
        y="14"
        fill="#FFFFFF"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
        fontSize="7"
        fontWeight="700"
        letterSpacing="0.8px"
      >
        ACESSE A
      </text>
      <text
        x="44"
        y="29"
        fill="#FFFFFF"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
        fontSize="13.5"
        fontWeight="600"
        letterSpacing="-0.2px"
      >
        Versão Web
      </text>
    </svg>
  )
}

/**
 * Componente <AppStoreBadge />
 * 
 * Botão dinâmico para download de aplicativo.
 * Suporta as lojas da Apple (App Store) e do Google (Google Play Store).
 * 
 * Propriedades:
 * - store: Destino do badge ("apple" | "google" | "web", padrão "apple")
 * - href: Endereço de destino do download (padrão "#")
 * - className: Classes adicionais para customização
 */
export function AppStoreBadge({ store = 'apple', href = '#', className, ...props }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center transition-all duration-300 hover:scale-105 hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:rounded-lg',
        className
      )}
      {...props}
    >
      {store === 'google' ? (
        <GoogleBadgeSvg />
      ) : store === 'web' ? (
        <WebBadgeSvg />
      ) : (
        <AppleBadgeSvg />
      )}
    </a>
  )
}
