import React from 'react'
import { motion } from 'motion/react'
import { AppStoreBadge } from '../ui/app-store-badge'
import { EyebrowLabel } from '../ui/eyebrow-label'

// Imagem única (mockup do iPhone já renderizado com a tela do app)
import mockupFinal from '../../assets/mockup-iphone-final.png'

// Animação do bloco de textos vindo da esquerda
const textVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 80, damping: 15 },
  },
}

/**
 * Seção de Download do App (AppDownload)
 *
 * Estratégia "mockup que vaza pelo topo": a <section> NÃO usa overflow-hidden
 * (senão o vazamento seria cortado). No desktop o celular é `absolute`, colado à
 * direita e à base (bottom-0); por ser mais alto que a seção, o topo sobe acima
 * da borda superior e fica visível (z-30) — o efeito de "peeking phone". Ancorar
 * por bottom-0 (em vez de top negativo) mantém a base alinhada ao fim da seção,
 * evitando que o celular invada a seção seguinte.
 *
 * No mobile o celular fica em FLUXO, centralizado abaixo do texto (um celular
 * absoluto de 400px cobriria o texto num viewport de ~390px).
 */
export function AppDownload() {
  return (
    <section
      className="relative w-full min-h-[600px] pt-16 text-white lg:min-h-[660px] lg:pt-0 xl:min-h-[780px]"
      style={{
        background:
          'radial-gradient(57.93% 57.93% at 50% -9.8%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.00) 100%), #184755',
      }}
    >
      {/* TEXTO — único conteúdo do container; o celular é absoluto e não interfere
          no espaçamento. max-w-[540px] garante que o texto nunca corra por baixo
          do mockup à direita. */}
      <div className="container mx-auto px-6 lg:flex lg:min-h-[660px] xl:min-h-[780px]">
        <div className="w-full max-w-7xl">
          <div className="relative z-20 flex max-w-[540px] flex-col items-start lg:h-full lg:justify-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="mb-4"
            >
              <EyebrowLabel>Baixe nosso app agora</EyebrowLabel>
            </motion.div>

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="font-serif text-4xl font-bold leading-[1.2] md:text-5xl"
            >
              Tenha gestão eficiente <br />{' '}
              <span className="text-accent">na palma da sua mão.</span>
            </motion.h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="my-6 h-[6px] w-[74px] rounded-full bg-accent"
            />

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="max-w-[440px] text-white/80"
            >
              Baixe o app FixYou e esteja sempre atualizado com o que acontece com
              a sua empresa.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={textVariants}
              className="mt-8"
            >
              {/* Wrapper estático: o `scale` mora aqui (não na motion.div), pois o
                  motion controla `transform` inline e sobrescreveria o scale do
                  Tailwind. origin-left ancora o crescimento à margem esquerda. */}
              <div className="flex origin-left scale-110 flex-wrap gap-4 sm:scale-125">
                <AppStoreBadge store="apple" href="#" />
                <AppStoreBadge store="google" href="#" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* MOCKUP — colado à direita. Desktop: absolute, ancorado à base
          (bottom-0); a imagem (mais alta que a seção) vaza pelo topo e fica
          visível acima da borda (sem overflow-hidden, z-30). Mobile: em fluxo,
          centralizado abaixo (w-[80%] max-w-[320px]).
          As classes Tailwind translate-* usam a propriedade CSS `translate`, que
          é independente do `transform` (scale) animado pela motion — logo não há
          conflito entre o deslocamento e a animação de entrada. */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="pointer-events-none relative z-30 mx-auto mt-12 w-[80%] max-w-[320px] select-none lg:absolute lg:bottom-0 lg:right-0 lg:top-auto lg:mt-0 lg:w-[416px] lg:max-w-none lg:-translate-x-12 xl:w-[512px] xl:-translate-x-40"
      >
        <img
          src={mockupFinal}
          alt="FixYou App Interface"
          className="h-auto w-full object-contain"
        />
      </motion.div>
    </section>
  )
}
