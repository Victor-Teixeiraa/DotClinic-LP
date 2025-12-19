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
    <section className="py-24 bg-white" id="recursos">
      <div className="container-custom">
        {/* Título da Seção */}
        <div
          ref={titleRef}
          className={`text-center mb-20 scroll-animate ${titleVisible ? 'animate-fadeInUp' : ''}`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Recursos Completos para sua{' '}
            <span className="text-primary">Clínica</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tudo que você precisa para gerenciar sua clínica de forma eficiente, em um único sistema
          </p>
        </div>

        {/* Grid de Features */}
        <div
          ref={gridRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 scroll-animate ${gridVisible ? 'animate-fadeInUp' : ''}`}
        >
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              {/* Ícone */}
              <div className="text-primary mb-6">
                {feature.icon}
              </div>

              {/* Título */}
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {feature.title}
              </h3>

              {/* Descrição */}
              <p className="text-gray-600 mb-6">
                {feature.description}
              </p>

              {/* Lista de Benefícios */}
              <ul className="space-y-3">
                {feature.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Link para saber mais */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <a
                  href={`https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre o recurso de ${feature.title} do DotClinic.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:text-secondary transition-colors flex items-center gap-2"
                >
                  Conheça todos os recursos
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-3xl p-12 border border-primary/30">
            <h3 className="text-3xl font-bold mb-4 text-gray-800">
              Pronto para transformar sua clínica?
            </h3>
            <p className="text-xl mb-8 text-gray-700">
              Solicite uma demonstração gratuita e veja como o DotClinic pode ajudar
            </p>
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma demonstração gratuita do DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              Solicitar Demonstração Gratuita
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
