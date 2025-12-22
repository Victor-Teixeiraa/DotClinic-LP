'use client'

/**
 * Componente SectionDivider - Divisor decorativo entre seções
 * Exibe um círculo/retângulo com seta apontando para baixo
 */
export default function SectionDivider() {
  return (
    <div className="relative w-full flex justify-center -mt-16 mb-16 z-20">
      {/* Container do círculo/retângulo */}
      <div className="relative">
        {/* Círculo/Retângulo com gradiente */}
        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#1e40af] rounded-2xl shadow-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer">
          {/* Seta para baixo */}
          <svg
            className="w-8 h-8 md:w-10 md:h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        {/* Glow effect */}
        <div className="absolute inset-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2563eb] to-[#1e40af] rounded-2xl blur-xl opacity-50 -z-10" />
      </div>
    </div>
  )
}
