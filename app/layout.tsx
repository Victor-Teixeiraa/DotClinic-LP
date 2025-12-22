import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DotClinic - Sistema de Gestão para Clínicas e Consultórios',
  description: 'Sistema completo de gestão para clínicas médicas e odontológicas. Prontuário eletrônico, agenda online, telemedicina e muito mais.',
  keywords: 'sistema para clínica, prontuário eletrônico, gestão clínica, telemedicina, agenda médica',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#3b82f6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
      </head>
      <body className="antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
