import Link from 'next/link'
import Image from 'next/image'

/**
 * Componente Footer - Rodapé do site
 * Inclui links, informações da empresa, redes sociais e informações legais
 */
export default function Footer() {
  // Ano atual para o copyright
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      {/* Seção Principal do Footer */}
      <div className="container-custom py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16">
          {/* Coluna 1 - Logo e Descrição */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Image
                src="/logos/logo dottech branca.jpg"
                alt="DotClinic Logo"
                width={140}
                height={40}
                className="h-12 w-auto"
              />
              <span className="text-lg font-bold text-white">Dot.Clinic</span>
            </div>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xs">
              Sistema completo de gestão para clínicas médicas e odontológicas. Simplifique sua rotina e aumente a produtividade.
            </p>
          </div>

          {/* Coluna 2 - Gestão da Clínica */}
          <div>
            <h4 className="text-base md:text-lg font-bold mb-6 text-white">Gestão da Clínica</h4>
            <ul className="space-y-3 md:space-y-4">
              <li>
                <Link href="#prontuario" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Prontuário Eletrônico
                </Link>
              </li>
              <li>
                <Link href="#agenda" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Agenda Médica
                </Link>
              </li>
              <li>
                <Link href="#financeiro" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Controle Financeiro
                </Link>
              </li>
              <li>
                <Link href="#tiss" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Faturamento TISS
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3 - Atendimento */}
          <div>
            <h4 className="text-base md:text-lg font-bold mb-6 text-white">Atendimento</h4>
            <ul className="space-y-3 md:space-y-4">
              <li>
                <Link href="#telemedicina" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Telemedicina
                </Link>
              </li>
              <li>
                <Link href="#odontologia" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Odontologia
                </Link>
              </li>
              <li>
                <Link href="#recursos" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Todos os Recursos
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4 - Informações Adicionais */}
          <div>
            <h4 className="text-base md:text-lg font-bold mb-6 text-white">Saiba Mais</h4>
            <ul className="space-y-3 md:space-y-4">
              <li>
                <Link href="#privacidade" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="#termos" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Termos de Serviço
                </Link>
              </li>
              <li>
                <Link href="#cookies" className="text-gray-400 hover:text-primary transition-colors text-sm md:text-base">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Seção Inferior - Copyright e Informações Legais */}
      <div className="border-t border-white/10">
        <div className="container-custom py-8 md:py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
            {/* Copyright */}
            <div className="text-gray-400 text-xs md:text-sm">
              © {currentYear} DotClinic. Todos os direitos reservados.
            </div>

            {/* Certificações/Selos */}
            <div className="flex items-center gap-6 md:gap-8">
              <div className="text-gray-400 text-xs md:text-sm flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                SSL Secure
              </div>
              <div className="text-gray-400 text-xs md:text-sm flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v2H2v-4l4.257-4.257A6 6 0 1118 8zm-6-4a1 1 0 100 2 2 2 0 012 2 1 1 0 102 0 4 4 0 00-4-4z" clipRule="evenodd" />
                </svg>
                LGPD Compliant
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
