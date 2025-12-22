'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import FunctionalitiesCarousel from './FunctionalitiesCarousel'

/**
 * Componente FunctionalitiesSection - Seção detalhada de funcionalidades
 * Exibe cada funcionalidade principal do sistema com imagem e descrição
 */
export default function FunctionalitiesSection() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()

  // Array com todas as funcionalidades principais
  const functionalities = [
    {
      id: 'dashboard',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
        </svg>
      ),
      title: 'Dashboard',
      description: 'Visão completa e em tempo real de todos os indicadores importantes da sua clínica. Acompanhe agendamentos, faturamento, pacientes atendidos e muito mais em gráficos intuitivos.',
      image: '/images/dashbord.png',
      imageAlt: 'Dashboard do sistema'
    },
    {
      id: 'agendas',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Agendas',
      description: 'Gerencie agendas de múltiplos profissionais em uma única tela. Visualize horários disponíveis, confirme consultas automaticamente e reduza faltas com lembretes via WhatsApp e SMS.',
      image: '/images/agendamento.png',
      imageAlt: 'Sistema de agendas'
    },

    {
      id: 'prontuarios',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: 'Prontuários',
      description: 'Prontuário eletrônico completo e personalizável. Registre consultas, prescrições, atestados, exames e procedimentos de forma ágil e segura, com assinatura digital.',
      image: '/images/prontuario.png',
      imageAlt: 'Prontuário eletrônico'
    },
    {
      id: 'financeiro',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Financeiro',
      description: 'Controle total das finanças da clínica. Gerencie contas a pagar e receber, visualize fluxo de caixa, emita recibos e notas fiscais, e tenha relatórios financeiros completos.',
      image: '/images/financeiro.png',
      imageAlt: 'Controle financeiro'
    },
    {
      id: 'comercial',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Comercial',
      description: 'Gestão comercial completa para sua clínica. Controle orçamentos, planos de tratamento, vendas de produtos e serviços, comissões e muito mais.',
      image: '/images/comercial.png',
      imageAlt: 'Gestão comercial'
    },
    {
      id: 'relatorios',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Relatórios',
      description: 'Mais de 50 relatórios gerenciais para análise completa do seu negócio. Acompanhe produtividade, faturamento, inadimplência, satisfação dos pacientes e muito mais.',
      image: '/images/relatorios.png',
      imageAlt: 'Relatórios gerenciais'
    }
  ]

  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-20 lg:pt-16 lg:pb-24 bg-gray-50 px-4 md:px-0" id="funcionalidades">
      <div className="container-custom">
        {/* Título da Seção */}
        <div
          ref={titleRef}
          className={`text-center mb-12 md:mb-16 lg:mb-20 scroll-animate ${titleVisible ? 'animate-fadeInUp' : ''}`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent mb-4 md:mb-6 leading-tight" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
            Conheça todas as Funcionalidades
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl text-gray-700 max-w-4xl mx-auto font-medium">
            Um sistema completo para gerenciar todos os aspectos da sua clínica
          </p>
        </div>

        {/* Lista de Funcionalidades - Carrossel */}
        <FunctionalitiesCarousel functionalities={functionalities} />

        {/* CTA Final */}
        <div className="mt-16 md:mt-20 lg:mt-32 text-center">
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl border border-gray-100">
            <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-gray-800">
              Veja o DotClinic em ação
            </h3>
            <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 text-gray-700 max-w-2xl mx-auto">
              Fale com nossa equipe e descubra como podemos transformar a gestão da sua clínica
            </p>
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de conversar com a equipe sobre o DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 md:px-8 lg:px-10 py-3 md:py-4 lg:py-4 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all font-semibold text-sm md:text-base lg:text-lg shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              Falar com nossa equipe
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
