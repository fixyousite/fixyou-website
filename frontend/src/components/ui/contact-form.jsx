import React, { useState } from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Input } from './input'
import { Textarea } from './textarea'
import { Button } from './button'
import { cn } from '../../utils/cn'

/**
 * Componente <ContactForm />
 * 
 * Molécula do Formulário de Contato.
 * Organizado em grid responsivo de inputs underline, projetado para renderizar sobre fundo escuro (bg-surface-teal).
 * Simula envio de dados com delay e exibe tela de sucesso interativa.
 */
export function ContactForm({ className, ...props }) {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    mensagem: '',
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Limpa o erro do campo ao digitar
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.nome.trim()) newErrors.nome = 'Nome completo é obrigatório'
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Formato de e-mail inválido'
    }
    
    if (!formData.telefone.trim()) {
      newErrors.telefone = 'Telefone é obrigatório'
    }

    if (!formData.mensagem.trim()) {
      newErrors.mensagem = 'Mensagem é obrigatória'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    
    // Simula uma chamada de API de 1.2 segundos
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1200)
  }

  const handleReset = () => {
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      empresa: '',
      mensagem: '',
    })
    setErrors({})
    setIsSuccess(false)
  }

  if (isSuccess) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center text-center p-8 py-16 bg-transparent border-0 relative w-full animate-in fade-in zoom-in-95 duration-500',
          className
        )}
        {...props}
      >
        {/* Ícone de Sucesso animado */}
        <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6 animate-bounce">
          <CheckCircle2 className="w-10 h-10" strokeWidth={1.5} />
        </div>
        
        <h3 className="font-serif text-3xl font-semibold text-white mb-4 leading-tight">
          Mensagem enviada com sucesso!
        </h3>
        
        <p className="font-sans text-base text-white/80 max-w-[28rem] mb-8 leading-relaxed">
          Obrigado pelo seu contato. Nossa equipe de governança e soluções retornará seu e-mail em breve.
        </p>

        <Button variant="secondary" onClick={handleReset}>
          Enviar outra mensagem
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('flex flex-col gap-6 w-full items-stretch relative', className)}
      noValidate
      {...props}
    >
      {/* Nome e E-mail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <Input
          label="Nome Completo"
          name="nome"
          placeholder="Seu nome"
          value={formData.nome}
          onChange={handleChange}
          error={errors.nome}
          disabled={isSubmitting}
        />
        <Input
          label="E-mail"
          name="email"
          type="email"
          placeholder="seu@email.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          disabled={isSubmitting}
        />
      </div>

      {/* Telefone e Empresa */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <Input
          label="Telefone"
          name="telefone"
          placeholder="DD 9XXXX-XXXX"
          value={formData.telefone}
          onChange={handleChange}
          error={errors.telefone}
          disabled={isSubmitting}
        />
        <Input
          label="Empresa"
          name="empresa"
          placeholder="Nome da sua empresa"
          value={formData.empresa}
          onChange={handleChange}
          error={errors.empresa}
          disabled={isSubmitting}
        />
      </div>

      {/* Mensagem */}
      <Textarea
        label="Mensagem"
        name="mensagem"
        placeholder="Escreva aqui a sua mensagem"
        value={formData.mensagem}
        onChange={handleChange}
        error={errors.mensagem}
        disabled={isSubmitting}
      />

      {/* Botão de Submissão */}
      <Button
        type="submit"
        variant="primary"
        disabled={isSubmitting}
        icon={ArrowRight}
        className="w-full mt-4"
      >
        {isSubmitting ? 'Enviando...' : 'Quero conhecer a FixYou'}
      </Button>
    </form>
  )
}
