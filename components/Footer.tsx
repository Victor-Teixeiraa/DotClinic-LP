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
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Coluna 1 - Logo e Descrição */}
          <div>
            <Image
              src="/logos/logo dottech branca.jpg"
              alt="DotClinic Logo"
              width={180}
              height={50}
              className="h-12 w-auto mb-6"
            />
            <p className="text-gray-400 leading-relaxed">
              Sistema completo de gestão para clínicas médicas e odontológicas.
              Simplifique sua rotina e aumente a produtividade.
            </p>
          </div>

          {/* Coluna 2 - Gestão da Clínica */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Gestão da Clínica</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#prontuario" className="text-gray-400 hover:text-primary transition-colors">
                  Prontuário Eletrônico
                </Link>
              </li>
              <li>
                <Link href="#agenda" className="text-gray-400 hover:text-primary transition-colors">
                  Agenda Médica
                </Link>
              </li>
              <li>
                <Link href="#financeiro" className="text-gray-400 hover:text-primary transition-colors">
                  Controle Financeiro
                </Link>
              </li>
              <li>
                <Link href="#tiss" className="text-gray-400 hover:text-primary transition-colors">
                  Faturamento TISS
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3 - Atendimento */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Atendimento</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#telemedicina" className="text-gray-400 hover:text-primary transition-colors">
                  Telemedicina
                </Link>
              </li>
              <li>
                <Link href="#odontologia" className="text-gray-400 hover:text-primary transition-colors">
                  Odontologia
                </Link>
              </li>
              <li>
                <Link href="#recursos" className="text-gray-400 hover:text-primary transition-colors">
                  Todos os Recursos
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Seção Inferior - Copyright e Informações Legais */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} DotClinic. Todos os direitos reservados.
            </div>

            {/* Links Legais */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link href="#privacidade" className="text-gray-400 hover:text-primary transition-colors">
                Política de Privacidade
              </Link>
              <Link href="#termos" className="text-gray-400 hover:text-primary transition-colors">
                Termos de Serviço
              </Link>
              <Link href="#cookies" className="text-gray-400 hover:text-primary transition-colors">
                Política de Cookies
              </Link>
            </div>

            {/* Certificações/Selos */}
            <div className="flex items-center gap-4">
              <div className="text-gray-400 text-xs flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                SSL Secure
              </div>
              <div className="text-gray-400 text-xs flex items-center gap-2">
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
