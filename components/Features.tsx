'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'

/**
 * Componente Features - Seção de recursos e funcionalidades principais
 * Exibe as principais funcionalidades do sistema em cards organizados
 */
export default function Features() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollAnimation()
  // Array com todas as features do sistema
  const features = [
    {
      id: 'prontuario',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: 'Prontuário Eletrônico',
      description: 'Prontuário completo e personalizável para cada especialidade médica',
      benefits: [
        'Modelos de anamnese personalizados',
        'Prescrição digital com assinatura eletrônica',
        'Histórico completo do paciente',
        'Anexos de exames e documentos',
        'Acesso rápido e seguro de qualquer lugar'
      ]
    },
    {
      id: 'agenda',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Agenda Médica Online',
      description: 'Gestão inteligente de consultas e horários para sua clínica',
      benefits: [
        'Agendamento online para pacientes',
        'Confirmação automática via WhatsApp e SMS',
        'Múltiplas agendas e profissionais',
        'Controle de encaixe e lista de espera',
        'Integração com Google Calendar'
      ]
    },
    {
      id: 'telemedicina',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Telemedicina',
      description: 'Realize consultas online com segurança e qualidade',
      benefits: [
        'Videoconferência integrada ao prontuário',
        'Sala de espera virtual',
        'Compartilhamento de tela e arquivos',
        'Gravação de consultas (opcional)',
        'Conforme regulamentação do CFM'
      ]
    },
    {
      id: 'financeiro',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Controle Financeiro',
      description: 'Gestão completa das finanças da sua clínica',
      benefits: [
        'Controle de contas a pagar e receber',
        'Fluxo de caixa detalhado',
        'Relatórios gerenciais completos',
        'Conciliação bancária automática',
        'Múltiplas formas de pagamento'
      ]
    },
    {
      id: 'odontologia',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Odontologia',
      description: 'Recursos específicos para clínicas odontológicas',
      benefits: [
        'Odontograma digital interativo',
        'Plano de tratamento detalhado',
        'Controle de orçamentos',
        'Gestão de laboratórios parceiros',
        'Protocolo de esterilização'
      ]
    },
    {
      id: 'tiss',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: 'Faturamento TISS',
      description: 'Automatize o faturamento para convênios e planos de saúde',
      benefits: [
        'Geração automática de guias TISS',
        'Validação em tempo real',
        'Envio eletrônico para operadoras',
        'Controle de glosas e repasses',
        'Relatórios de produtividade'
      ]
    }
  ]

  return (
    <section className="py-16 md:py-20 lg:py-32 bg-gradient-to-b from-white via-blue-50/30 to-white" id="recursos">
      <div className="container-custom">
        {/* Título da Seção */}
        <div
          ref={titleRef}
          className={`text-center mb-12 md:mb-16 lg:mb-24 scroll-animate ${titleVisible ? 'animate-fadeInUp' : ''}`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent mb-4 md:mb-6 leading-tight" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
            Recursos Completos para sua Clínica
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl text-gray-700 max-w-4xl mx-auto font-medium">
            Tudo que você precisa para gerenciar sua clínica de forma eficiente, em um único sistema
          </p>
        </div>

        {/* Grid de Features */}
        <div
          ref={gridRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 scroll-animate ${gridVisible ? 'animate-fadeInUp' : ''}`}
        >
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group bg-white rounded-3xl p-6 md:p-8 hover:bg-gradient-to-br hover:from-blue-50 hover:to-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 border-gray-100 hover:border-primary/50 overflow-hidden relative"
            >
              {/* Elemento decorativo de fundo */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-primary/30 to-blue-400/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-primary/20 to-blue-300/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Ícone com Badge */}
              <div className="relative z-10 mb-6 inline-block">
                <div className="p-5 bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#1e40af] rounded-2xl text-white shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                  {feature.icon}
                </div>
              </div>

              {/* Título */}
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-3 md:mb-4 group-hover:text-primary transition-colors relative z-10">
                {feature.title}
              </h3>

              {/* Descrição */}
              <p className="text-gray-600 text-base md:text-lg mb-5 md:mb-6 leading-relaxed relative z-10 font-medium">
                {feature.description}
              </p>

              {/* Lista de Benefícios */}
              <ul className="space-y-3 mb-6 relative z-10">
                {feature.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover:scale-125 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm md:text-base leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Link para saber mais */}
              <div className="pt-6 border-t border-gray-200 group-hover:border-primary/30 transition-colors relative z-10">
                <a
                  href={`https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre o recurso de ${feature.title} do DotClinic.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-bold hover:text-blue-700 transition-colors flex items-center gap-2 group-hover:gap-4 text-sm md:text-base"
                >
                  Conheça todos os recursos
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 md:mt-20 lg:mt-28 text-center">
          <div className="bg-gradient-to-br from-primary/10 via-blue-50 to-primary/5 rounded-3xl md:rounded-[2.5rem] p-8 md:p-12 lg:p-16 border-2 border-primary/20 shadow-xl relative overflow-hidden">
            {/* Elementos decorativos */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-blue-400/20 to-transparent rounded-full blur-2xl" />

            <div className="relative z-10">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
                Pronto para transformar sua clínica?
              </h3>
              <p className="text-lg md:text-xl lg:text-2xl mb-8 md:mb-10 text-gray-700 max-w-3xl mx-auto font-medium">
                Fale com nossa equipe e descubra como o DotClinic pode transformar sua clínica
              </p>
              <a
                href="https://wa.me/5511999999999?text=Olá! Gostaria de conversar sobre o DotClinic."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 md:px-12 lg:px-14 py-4 md:py-5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-full hover:shadow-2xl transition-all font-bold text-base md:text-lg lg:text-xl shadow-xl hover:scale-105 transform duration-300"
              >
                Entrar em contato agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
