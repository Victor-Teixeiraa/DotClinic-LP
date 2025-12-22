'use client'

import { useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

/**
 * Componente FAQ - Seção de perguntas frequentes
 * Implementa accordion para exibir respostas de forma organizada
 */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { elementRef: faqRef, isVisible: faqVisible } = useScrollAnimation()

  // Array com perguntas e respostas frequentes
  const faqs = [
    {
      question: 'Como funciona a migração dos meus dados para o DotClinic?',
      answer: 'Nossa equipe especializada cuida de toda a migração dos seus dados de forma segura e gratuita. Importamos prontuários, cadastros de pacientes, histórico financeiro e agendamentos. O processo é acompanhado por um especialista que garante que nenhuma informação seja perdida. Em média, a migração completa leva de 3 a 5 dias úteis, dependendo do volume de dados.'
    },
    {
      question: 'Os meus dados ficam seguros? Vocês fazem backup?',
      answer: 'Sim! A segurança dos dados é nossa prioridade máxima. Todos os dados são armazenados em servidores de alta segurança na AWS (Amazon Web Services) com criptografia de ponta a ponta. Realizamos backups automáticos a cada 6 horas e mantemos cópias em diferentes localizações geográficas. Além disso, somos certificados pela LGPD e seguimos todas as normas de proteção de dados da área da saúde.'
    },
    {
      question: 'Quanto tempo leva para implementar o sistema na minha clínica?',
      answer: 'A implementação do DotClinic é rápida e descomplicada. Após a contratação, você já pode começar a usar o sistema imediatamente. Oferecemos treinamento online ao vivo para você e sua equipe, que geralmente dura de 2 a 4 horas. Nossa equipe de suporte fica disponível durante todo o processo de adaptação para tirar dúvidas e garantir uma transição suave.'
    },
    {
      question: 'Preciso comprar licenças para cada profissional?',
      answer: 'Não! Nossos planos incluem usuários ilimitados. Você pode cadastrar quantos médicos, dentistas, secretárias e outros profissionais precisar, sem custo adicional. Cobramos apenas por clínica/CNPJ, não por usuário. Isso torna o DotClinic muito mais econômico, especialmente para clínicas com múltiplos profissionais.'
    },
    {
      question: 'Existe contrato de fidelidade?',
      answer: 'Não trabalhamos com contrato de fidelidade. Você pode cancelar o serviço a qualquer momento, sem multas ou taxas de cancelamento. Acreditamos que a qualidade do nosso sistema e do nosso suporte são os melhores motivos para você continuar conosco. Mesmo após o cancelamento, garantimos o acesso aos seus dados por 90 dias para que você possa exportá-los se necessário.'
    },
    {
      question: 'Como funciona o suporte técnico?',
      answer: 'Oferecemos suporte técnico especializado 7 dias por semana, incluindo sábados e domingos. Você pode entrar em contato via WhatsApp, telefone, e-mail ou chat dentro do sistema. Nossa equipe de suporte é formada por profissionais capacitados que conhecem profundamente tanto o sistema quanto a rotina de clínicas médicas e odontológicas. O tempo médio de resposta é de apenas 5 minutos durante o horário comercial.'
    }
  ]

  // Função para abrir/fechar items do accordion
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 md:py-20 lg:py-32 bg-white px-4 md:px-0" id="faq">
      <div className="container-custom">
        {/* Título da Seção */}
        <div
          ref={titleRef}
          className={`text-center mb-12 md:mb-16 lg:mb-20 scroll-animate ${titleVisible ? 'animate-fadeInUp' : ''}`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent mb-4 md:mb-6 leading-tight" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
            Perguntas Frequentes
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl text-gray-700 max-w-3xl mx-auto font-medium">
            Tire suas dúvidas sobre o DotClinic
          </p>
        </div>

        {/* Accordion de Perguntas */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={faqRef}
            className={`space-y-4 scroll-animate ${faqVisible ? 'animate-fadeInUp' : ''}`}
          >
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md border border-gray-100"
              >
                {/* Pergunta (Header do Accordion) */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-4 sm:px-6 md:px-8 py-4 md:py-6 text-left flex items-center justify-between gap-3 md:gap-4 hover:bg-gray-100 transition-colors"
                >
                  <span className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 pr-4 md:pr-8">
                    {faq.question}
                  </span>

                  {/* Ícone de Expandir/Recolher */}
                  <svg
                    className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Resposta (Conteúdo do Accordion) */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-[500px]' : 'max-h-0'
                  }`}
                >
                  <div className="px-4 sm:px-6 md:px-8 pb-4 md:pb-6 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed border-t border-gray-200 pt-4 md:pt-6 bg-white">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA de Contato */}
        <div className="mt-12 md:mt-16 lg:mt-20 text-center">
          <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-6 md:mb-8 font-medium">
            Não encontrou a resposta que procurava?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de falar com a equipe sobre o DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 md:px-8 lg:px-10 py-3 md:py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white rounded-full hover:shadow-2xl transition-all font-bold text-sm md:text-base lg:text-lg shadow-xl hover:scale-105 transform"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Falar com nossa equipe
            </a>

            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de conversar com a equipe sobre o DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 md:px-8 lg:px-10 py-3 md:py-4 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-all font-bold text-sm md:text-base lg:text-lg shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              Entrar em contato
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
