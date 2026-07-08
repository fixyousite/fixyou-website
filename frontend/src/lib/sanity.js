import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

/**
 * Client de leitura do Sanity CMS.
 *
 * IDs vêm de variáveis de ambiente do Vite (prefixo VITE_, expostas no client).
 * projectId/dataset do Sanity são públicos por natureza (não são segredos).
 * useCdn: true usa o CDN de leitura (mais rápido/barato) — ideal para conteúdo público.
 */
export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_SANITY_DATASET,
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
})

// Builder de URLs de imagem (permite .width()/.height()/.url() com hotspot/crop).
const builder = createImageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}
