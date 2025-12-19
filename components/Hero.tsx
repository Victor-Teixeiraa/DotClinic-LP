'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

/**
 * Componente Hero - Seção principal da página inicial
 * Design inspirado no Clínica nas Nuvens com layout clean e profissional
 */
export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative bg-white lg:min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-10 md:pt-20 md:pb-12 lg:pt-24 lg:pb-16 px-4 md:px-0">
      <div className="container-custom relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 lg:gap-16">
          {/* Conteúdo da Esquerda */}
          <div className={`w-full md:w-1/2 relative z-10 pt-2 md:pt-4 lg:pt-16 pb-4 md:pb-6 lg:pb-20 ${mounted ? 'animate-fadeInUp' : 'opacity-0'}`}>
            {/* Tag Superior */}
            <h1 className="text-gray-500 text-sm sm:text-base md:text-lg lg:text-2xl font-normal mt-2 md:mt-3 lg:mt-10 mb-3 md:mb-4 lg:mb-6">Sistema para clínicas</h1>

            {/* Título Principal */}
            <h2 className="font-bold text-primary mb-4 md:mb-6 lg:mb-8 text-3xl sm:text-4xl md:text-5xl lg:text-8xl xl:text-9xl leading-tight lg:leading-[1.1]">
              O software que resolve a gestão da clínica
            </h2>

            {/* Descrição */}
            <p className="font-normal mb-4 md:mb-6 lg:mb-8 text-sm sm:text-base md:text-base lg:text-2xl leading-relaxed text-gray-800">
              O DotClinic é um <strong>sistema para clínicas</strong> com prontuário eletrônico, agenda médica online, controle financeiro e mais de 200 outros recursos.
            </p>

            {/* Lista de Benefícios */}
            <ul className="list-disc pl-6 mb-6 md:mb-8 lg:mb-10 text-sm sm:text-base md:text-base lg:text-2xl font-normal space-y-1 md:space-y-2 lg:space-y-4 text-gray-800">
              <li>Reduza em até 50% a falta de pacientes;</li>
              <li>Aumente em até 20% a receita com agendamentos online;</li>
              <li>Mais de 35 mil usuários.</li>
            </ul>

            {/* Botão de Ação */}
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma demonstração do DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white px-5 sm:px-6 md:px-8 lg:px-12 py-2.5 sm:py-3 md:py-4 lg:py-5 rounded-full hover:bg-opacity-90 transition-all font-semibold text-sm sm:text-base md:text-base lg:text-xl shadow-lg hover:shadow-xl"
            >
              Solicite uma demonstração
            </a>
          </div>

          {/* Imagem/Dashboard da Direita */}
          <div className="w-full md:w-1/2 relative h-auto flex items-center justify-center py-4 md:py-0">
            {/* Imagem do Profissional */}
            <div className="relative flex items-center justify-center w-full">
              <Image
                src="/images/medico1.png"
                alt="Profissional de saúde"
                width={900}
                height={1200}
                className="w-full h-auto object-contain max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
