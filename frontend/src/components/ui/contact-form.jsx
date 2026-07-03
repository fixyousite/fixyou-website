import React, { useEffect } from 'react'
import { cn } from '../../utils/cn'

/**
 * Componente <ContactForm />
 * 
 * Molécula do Formulário de Contato.
 * Integra o formulário do HubSpot do cliente de forma programática.
 * Evita limitações de profundidade de MutationObserver em Single Page Applications (SPAs)
 * carregando o script de embed v2.js e disparando hbspt.forms.create no contêiner alvo.
 */
export function ContactForm({ className, ...props }) {
  useEffect(() => {
    let isMounted = true
    const scriptId = 'hs-script-loader'
    let script = document.getElementById(scriptId)

    const createForm = () => {
      if (window.hbspt && isMounted) {
        const container = document.getElementById('hubspot-form-container')
        if (container) {
          container.innerHTML = ''
        }

        window.hbspt.forms.create({
          region: 'na1',
          portalId: '51236253',
          formId: 'df992920-78d2-4140-b6f0-d64a5b392239',
          target: '#hubspot-form-container'
        })
      }
    }

    if (!script) {
      script = document.createElement('script')
      script.src = 'https://js.hsforms.net/forms/embed/v2.js'
      script.id = scriptId
      script.async = true
      script.defer = true
      script.onload = createForm
      document.body.appendChild(script)
    } else {
      if (window.hbspt) {
        createForm()
      } else {
        // Polling para aguardar a inicialização do window.hbspt sem encadear múltiplos onloads
        const interval = setInterval(() => {
          if (window.hbspt) {
            clearInterval(interval)
            createForm()
          }
        }, 100)
        return () => {
          isMounted = false
          clearInterval(interval)
        }
      }
    }

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div
      className={cn('w-full flex justify-center', className)}
      {...props}
    >
      <div className="w-full max-w-2xl bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 text-ink">
        <div id="hubspot-form-container" className="w-full min-h-[350px]">
          {/* Placeholder de carregamento premium */}
          <div className="flex items-center justify-center h-full text-body/50 font-sans text-sm py-16 animate-pulse">
            Carregando formulário...
          </div>
        </div>
      </div>
    </div>
  )
}
