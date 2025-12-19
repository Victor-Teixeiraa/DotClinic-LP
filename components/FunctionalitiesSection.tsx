'use client'

import Image from 'next/image'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

/**
 * Componente individual para cada funcionalidade
 */
interface FunctionalityItemProps {
  functionality: {
    id: string
    icon: React.ReactNode
    title: string
    description: string
    image: string
    imageAlt: string
    reverse: boolean
    imageBg?: string
  }
}

function FunctionalityItem({ functionality: func }: FunctionalityItemProps) {
  const { elementRef, isVisible } = useScrollAnimation()

  // Verifica se é uma imagem placeholder ou real
  const isPlaceholder = func.image.includes('placeholder')

  return (
    <div
      ref={elementRef}
      className={`scroll-animate ${isVisible ? 'animate-fadeInUp' : ''}`}
    >
      <div className={`flex flex-col ${func.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-6 md:gap-8 lg:gap-12`}>
        {/* Imagem */}
        <div className="w-full md:w-1/2">
          {isPlaceholder ? (
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/10 to-primary/5 aspect-video flex items-center justify-center">
              {/* Placeholder Image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    {func.icon}
                  </div>
                  <p className="text-gray-500 text-sm">Imagem: {func.image}</p>
                </div>
              </div>
            </div>
          ) : (
            /* Real Image - Sem bordas e tamanho natural */
            <div className={`flex justify-center ${func.imageBg || ''}`}>
              <Image
                src={func.image}
                alt={func.imageAlt}
                width={1200}
                height={600}
                className="w-full h-auto object-contain max-h-[600px]"
              />
            </div>
          )}
        </div>

        {/* Conteúdo */}
        <div className="w-full md:w-1/2">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 md:w-16 h-14 md:h-16 rounded-2xl bg-primary text-white flex items-center justify-center flex-shrink-0 text-lg md:text-xl">
              {func.icon}
            </div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">
              {func.title}
            </h3>
          </div>

          <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">
            {func.description}
          </p>

          <a
            href={`https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre ${func.title} do DotClinic.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all font-semibold text-sm md:text-base shadow-lg hover:shadow-xl hover:scale-105 transform"
          >
            Saiba mais sobre {func.title}
            <svg className="w-4 md:w-5 h-4 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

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
      imageAlt: 'Dashboard do sistema',
      reverse: false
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
      imageAlt: 'Sistema de agendas',
      reverse: true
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
      imageAlt: 'Prontuário eletrônico',
      reverse: true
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
      imageAlt: 'Controle financeiro',
      reverse: false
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
      imageAlt: 'Gestão comercial',
      reverse: true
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
      imageAlt: 'Relatórios gerenciais',
      reverse: false
    }
  ]

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-gray-50 px-4 md:px-0" id="funcionalidades">
      <div className="container-custom">
        {/* Título da Seção */}
        <div
          ref={titleRef}
          className={`text-center mb-12 md:mb-16 lg:mb-20 scroll-animate ${titleVisible ? 'animate-fadeInUp' : ''}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-gray-800 mb-4">
            Conheça todas as <span className="text-primary">Funcionalidades</span>
          </h2>
          <p className="text-base sm:text-lg md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Um sistema completo para gerenciar todos os aspectos da sua clínica
          </p>
        </div>

        {/* Lista de Funcionalidades */}
        <div className="space-y-16 md:space-y-20 lg:space-y-32">
          {functionalities.map((func) => (
            <FunctionalityItem key={func.id} functionality={func} />
          ))}
        </div>

        {/* CTA Final */}
        <div className="mt-16 md:mt-20 lg:mt-32 text-center">
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl border border-gray-100">
            <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-gray-800">
              Veja o DotClinic em ação
            </h3>
            <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 text-gray-700 max-w-2xl mx-auto">
              Agende uma demonstração personalizada e descubra como podemos transformar a gestão da sua clínica
            </p>
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma demonstração completa do DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 md:px-8 lg:px-10 py-3 md:py-4 lg:py-4 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all font-semibold text-sm md:text-base lg:text-lg shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              Agendar Demonstração Gratuita
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
