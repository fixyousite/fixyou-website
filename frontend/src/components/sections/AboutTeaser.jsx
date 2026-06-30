import React from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EyebrowLabel } from '../ui/eyebrow-label'
import { Divider } from '../ui/divider'
import { Button } from '../ui/button'

import quemSomosHero from '../../assets/quemsomos-hero.png'

// Variantes de animação com stagger para os elementos de texto
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
}

// Animação da imagem vindo da direita
const imageVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 60, damping: 18, duration: 0.8 },
  },
}

/**
 * Seção AboutTeaser — "Quem Somos" (Teaser para a Home)
 *
 * Grid 2 colunas: texto à esquerda com eyebrow, título serifado, parágrafos
 * e botão primário; imagem corporativa à direita com bordas arredondadas.
 * Fundo claro (#fefefe) com padding vertical generoso (100px do Figma).
 */
export function AboutTeaser() {
  return (
    <section className="w-full bg-[#fefefe] py-20 lg:py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Coluna da Esquerda: Textos e Botão */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-start"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="mb-4">
              <EyebrowLabel>QUEM SOMOS</EyebrowLabel>
            </motion.div>

            {/* Título */}
            <motion.h2
              variants={itemVariants}
              className="font-serif font-semibold text-4xl md:text-[48px] leading-[1.2] tracking-tight max-w-[584px]"
            >
              <span className="text-accent">Inovação e Governança </span>
              <span className="text-ink">para Operações Humanas.</span>
            </motion.h2>

            {/* Divisor dourado */}
            <motion.div variants={itemVariants} className="my-6">
              <Divider className="w-[74px] h-[6px]" />
            </motion.div>

            {/* Parágrafos */}
            <motion.div variants={itemVariants} className="space-y-6 max-w-[584px]">
              <p className="font-sans text-base leading-relaxed text-body">
                Não entregamos apenas gestão. Criamos um ecossistema integrado onde
                inovação e qualidade se unem para transformar o futuro das organizações.
              </p>
              <p className="font-sans text-base leading-relaxed text-body">
                O FixYou é uma plataforma integrada que garante que as pessoas certas
                estejam no lugar certo e no tempo certo. Empodera gestores a terem visão
                do passado, presente e futuro da operação, criando ambientes de trabalho
                mais justos, eficientes e saudáveis.
              </p>
            </motion.div>

            {/* Botão */}
            <motion.div variants={itemVariants} className="mt-8">
              <Link to="/quem-somos">
                <Button variant="primary" icon={ArrowRight}>
                  Saiba mais
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Coluna da Direita: Imagem */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full"
          >
            <img
              src={quemSomosHero}
              alt="Edifício corporativo com pessoas caminhando em passarela de vidro ao pôr do sol"
              className="w-full h-auto object-cover rounded-[15px] shadow-lg"
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
