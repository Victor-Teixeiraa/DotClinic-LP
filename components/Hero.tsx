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
    <section className="relative bg-white min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-14 sm:pt-36 sm:pb-18 md:pt-40 md:pb-20 lg:pt-44 lg:pb-24 px-4 sm:px-6 md:px-8" id="inicio">
      {/* Fundo de Clínica - Imagem Real Borrada e com Baixa Opacidade */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          backgroundImage: 'url(/images/clinica.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          filter: 'blur(8px) brightness(1.25) saturate(0)',
          opacity: 0.8,
        }}
      />

      {/* Overlay branco para efeito esbranquiçado */}
      <div className="absolute inset-0 bg-white/60" />

      <div className="container-custom relative z-10 w-full max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 lg:gap-16">
          {/* Conteúdo da Esquerda */}
          <div className={`w-full md:w-1/2 relative z-10 ${mounted ? 'animate-fadeInUp' : 'opacity-0'}`}>
            {/* Tag Superior */}
            <h1 className="text-gray-500 text-base sm:text-lg md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-normal mb-3 sm:mb-3 md:mb-4 lg:mb-5">Sistema para clínicas</h1>

            {/* Título Principal */}
            <h2 className="font-bold bg-gradient-to-r from-[#2563eb] via-[#1d4ed8] to-[#1e40af] bg-clip-text text-transparent mb-4 sm:mb-5 md:mb-5 lg:mb-6 text-3xl sm:text-4xl md:text-4xl lg:text-6xl xl:text-8xl 2xl:text-9xl leading-tight" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
              O software que resolve a gestão da clínica
            </h2>

            {/* Descrição */}
            <p className="font-normal mb-5 sm:mb-6 md:mb-6 lg:mb-7 text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl leading-relaxed text-gray-800">
              O DotClinic é um <strong>sistema para clínicas</strong> com prontuário eletrônico, agenda médica online, controle financeiro e mais de 200 outros recursos.
            </p>

            {/* Lista de Benefícios */}
            <ul className="list-disc pl-5 sm:pl-6 lg:pl-7 mb-6 sm:mb-7 md:mb-7 lg:mb-8 text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-normal space-y-2.5 sm:space-y-3 md:space-y-3 lg:space-y-4 text-gray-800">
              <li>Reduza em até 50% a falta de pacientes;</li>
              <li>Aumente em até 20% a receita com agendamentos online;</li>
              <li>Mais de 35 mil usuários.</li>
            </ul>

            {/* Botão de Ação */}
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de falar com a equipe sobre o DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white px-10 sm:px-12 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-4 sm:py-4.5 md:py-4.5 lg:py-5 xl:py-6 2xl:py-7 rounded-full hover:shadow-2xl transition-all font-bold text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl shadow-xl hover:scale-105 transform"
            >
              Falar com nossa equipe
            </a>
          </div>

          {/* Imagem/Dashboard da Direita */}
          <div className="w-full md:w-1/2 relative h-auto flex items-center justify-center mt-6 md:mt-0">
            {/* Imagem do Profissional */}
            <div className="relative flex items-center justify-center w-full z-10">
              <Image
                src="/images/medico1.png"
                alt="Profissional de saúde"
                width={1200}
                height={1600}
                className="w-full h-auto object-contain max-w-[360px] sm:max-w-[420px] md:max-w-lg lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
