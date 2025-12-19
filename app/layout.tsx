import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DotClinic - Sistema de Gestão para Clínicas e Consultórios',
  description: 'Sistema completo de gestão para clínicas médicas e odontológicas. Prontuário eletrônico, agenda online, telemedicina e muito mais.',
  keywords: 'sistema para clínica, prontuário eletrônico, gestão clínica, telemedicina, agenda médica',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
