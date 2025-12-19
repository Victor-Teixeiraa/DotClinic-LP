'use client'

import { useState } from 'react'

/**
 * Interface para os dados do formulário
 */
interface FormData {
  profession: string
  fullName: string
  email: string
  phone: string
  clinicName: string
  employeeCount: string
}

/**
 * Props do componente DemoModal
 */
interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Componente DemoModal - Modal para solicitar demonstração
 * Inclui formulário completo com validação
 */
export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [formData, setFormData] = useState<FormData>({
    profession: '',
    fullName: '',
    email: '',
    phone: '',
    clinicName: '',
    employeeCount: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  // Função para atualizar campos do formulário
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Função para formatar telefone
  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 11) {
      return numbers
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
    }
    return value.slice(0, -1)
  }

  // Função para lidar com mudança de telefone
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    setFormData(prev => ({
      ...prev,
      phone: formatted
    }))
  }

  // Função para enviar formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simula envio de formulário (aqui você integraria com sua API)
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Sucesso
      setSubmitStatus('success')

      // Reseta o formulário após 3 segundos
      setTimeout(() => {
        setFormData({
          profession: '',
          fullName: '',
          email: '',
          phone: '',
          clinicName: '',
          employeeCount: ''
        })
        setSubmitStatus('idle')
        onClose()
      }, 3000)

    } catch (error) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Não renderiza nada se o modal não estiver aberto
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header do Modal */}
        <div className="sticky top-0 bg-gradient-to-r from-secondary to-[#1a1f2e] text-white p-6 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2">Solicitar Demonstração</h2>
            <p className="text-gray-300">Preencha o formulário e entraremos em contato</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-primary transition-colors"
            aria-label="Fechar modal"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Corpo do Modal - Formulário */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Campo Profissão */}
          <div>
            <label htmlFor="profession" className="block text-sm font-semibold text-secondary mb-2">
              Profissão *
            </label>
            <select
              id="profession"
              name="profession"
              value={formData.profession}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
            >
              <option value="">Selecione sua profissão</option>
              <option value="medico">Médico</option>
              <option value="dentista">Dentista</option>
              <option value="psicologo">Psicólogo</option>
              <option value="fisioterapeuta">Fisioterapeuta</option>
              <option value="nutricionista">Nutricionista</option>
              <option value="veterinario">Veterinário</option>
              <option value="outros">Outros</option>
            </select>
          </div>

          {/* Campo Nome Completo */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-secondary mb-2">
              Nome Completo *
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
              placeholder="Digite seu nome completo"
            />
          </div>

          {/* Campos Email e Telefone - Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Campo Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-secondary mb-2">
                E-mail *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                placeholder="seu@email.com"
              />
            </div>

            {/* Campo Telefone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-secondary mb-2">
                Telefone/WhatsApp *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handlePhoneChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                placeholder="(11) 99999-9999"
              />
            </div>
          </div>

          {/* Campos Nome da Clínica e Número de Funcionários - Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Campo Nome da Clínica */}
            <div>
              <label htmlFor="clinicName" className="block text-sm font-semibold text-secondary mb-2">
                Nome da Clínica *
              </label>
              <input
                type="text"
                id="clinicName"
                name="clinicName"
                value={formData.clinicName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
                placeholder="Nome da sua clínica"
              />
            </div>

            {/* Campo Número de Funcionários */}
            <div>
              <label htmlFor="employeeCount" className="block text-sm font-semibold text-secondary mb-2">
                Número de Funcionários
              </label>
              <select
                id="employeeCount"
                name="employeeCount"
                value={formData.employeeCount}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none transition-colors"
              >
                <option value="">Selecione</option>
                <option value="1-5">1 a 5</option>
                <option value="6-10">6 a 10</option>
                <option value="11-20">11 a 20</option>
                <option value="21-50">21 a 50</option>
                <option value="50+">Mais de 50</option>
              </select>
            </div>
          </div>

          {/* Informação sobre Privacidade */}
          <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
            <p className="flex items-start gap-2">
              <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Seus dados estão seguros conosco. Utilizamos criptografia e seguimos todas as normas da LGPD.
            </p>
          </div>

          {/* Mensagem de Status */}
          {submitStatus === 'success' && (
            <div className="bg-green-50 border-2 border-green-500 text-green-700 rounded-lg p-4 flex items-start gap-3">
              <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-bold">Solicitação enviada com sucesso!</h4>
                <p className="text-sm">Entraremos em contato em breve pelo WhatsApp ou e-mail.</p>
              </div>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="bg-red-50 border-2 border-red-500 text-red-700 rounded-lg p-4 flex items-start gap-3">
              <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-bold">Erro ao enviar solicitação</h4>
                <p className="text-sm">Tente novamente ou entre em contato pelo WhatsApp.</p>
              </div>
            </div>
          )}

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-8 py-4 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transform disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? 'Enviando...' : 'Solicitar Demonstração'}
            </button>

            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-8 py-4 bg-green-500 text-white rounded-full hover:bg-green-600 transition-all font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transform flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
