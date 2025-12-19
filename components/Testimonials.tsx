'use client'

import { useState, useEffect, useRef } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

/**
 * Componente Testimonials - Seção de depoimentos de clientes
 * Exibe avaliações e opiniões reais de usuários do sistema
 */
export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [animatedNumbers, setAnimatedNumbers] = useState({
    clients: 0,
    consultations: 0,
    uptime: 0,
    rating: 0
  })
  const statsRef = useRef<HTMLDivElement>(null)
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { elementRef: carouselRef, isVisible: carouselVisible } = useScrollAnimation()

  // Intersection Observer para detectar quando as estatísticas estão visíveis
  useEffect(() => {
    const currentRef = statsRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [isVisible])

  // Anima os números quando a seção fica visível
  useEffect(() => {
    if (!isVisible) return

    const duration = 2000 // 2 segundos
    const steps = 60
    const stepDuration = duration / steps

    const targets = {
      clients: 10000,
      consultations: 1000000,
      uptime: 99.9,
      rating: 4.9
    }

    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedNumbers({
        clients: Math.floor(targets.clients * progress),
        consultations: Math.floor(targets.consultations * progress),
        uptime: parseFloat((targets.uptime * progress).toFixed(1)),
        rating: parseFloat((targets.rating * progress).toFixed(1))
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedNumbers(targets)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [isVisible])

  // Array com depoimentos de clientes
  const testimonials = [
    {
      id: 1,
      name: 'Dr. João Silva',
      role: 'Clínico Geral',
      rating: 5,
      text: 'O DotClinic transformou completamente a gestão do meu consultório. A facilidade de uso e os recursos completos me ajudaram a otimizar o atendimento aos pacientes.',
      avatar: '👨‍⚕️'
    },
    {
      id: 2,
      name: 'Dra. Maria Santos',
      role: 'Pediatra',
      rating: 5,
      text: 'Excelente sistema! O prontuário eletrônico é muito intuitivo e o suporte é sempre rápido e eficiente. Recomendo para todos os colegas.',
      avatar: '👩‍⚕️'
    },
    {
      id: 3,
      name: 'Dr. Carlos Oliveira',
      role: 'Dentista',
      rating: 5,
      text: 'A função de odontograma digital é incrível! Facilita muito a visualização e o acompanhamento dos tratamentos. Meus pacientes adoram a modernidade.',
      avatar: '🦷'
    },
    {
      id: 4,
      name: 'Dra. Ana Costa',
      role: 'Dermatologista',
      rating: 5,
      text: 'A telemedicina integrada foi um diferencial durante a pandemia e continua sendo muito útil. Sistema completo e confiável.',
      avatar: '👩‍⚕️'
    },
    {
      id: 5,
      name: 'Dr. Pedro Almeida',
      role: 'Ortopedista',
      rating: 5,
      text: 'O controle financeiro me ajudou a ter uma visão clara da saúde financeira da clínica. Relatórios detalhados e fáceis de entender.',
      avatar: '👨‍⚕️'
    },
    {
      id: 6,
      name: 'Dra. Juliana Lima',
      role: 'Ginecologista',
      rating: 5,
      text: 'A agenda online reduziu significativamente as faltas. Os pacientes recebem lembretes automáticos e podem confirmar pelo WhatsApp. Muito prático!',
      avatar: '👩‍⚕️'
    },
    {
      id: 7,
      name: 'Dr. Ricardo Mendes',
      role: 'Cardiologista',
      rating: 5,
      text: 'Sistema robusto e seguro. Trabalho com dados sensíveis e tenho total confiança na proteção oferecida pelo DotClinic.',
      avatar: '❤️'
    }
  ]

  // Função para navegar entre depoimentos
  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Renderiza estrelas de avaliação
  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  // Calcula quais depoimentos mostrar (3 por vez em desktop)
  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length]
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container-custom">
        {/* Título da Seção */}
        <div
          ref={titleRef}
          className={`text-center mb-16 scroll-animate ${titleVisible ? 'animate-fadeInUp' : ''}`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Opiniões reais de quem usa <br />nosso software médico
          </h2>
        </div>

        {/* Carousel de Depoimentos */}
        <div
          ref={carouselRef}
          className={`relative scroll-animate ${carouselVisible ? 'animate-fadeIn' : ''}`}
        >
          {/* Depoimentos */}
          <div className="grid md:grid-cols-3 gap-8">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`bg-white rounded-3xl p-10 shadow-md hover:shadow-lg transition-all duration-300 ${
                  index === 0 ? 'md:scale-105 md:shadow-lg' : ''
                }`}
              >
                {/* Estrelas */}
                <div className="flex justify-center gap-1 mb-6">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Texto do Depoimento */}
                <p className="text-gray-700 mb-8 leading-relaxed text-center">
                  &quot;{testimonial.text}&quot;
                </p>

                {/* Info do Cliente - Centralizada */}
                <div className="flex flex-col items-center gap-3 mt-6">
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center text-3xl bg-gray-100">
                    {testimonial.avatar}
                  </div>

                  {/* Nome e Cargo */}
                  <div className="text-center">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-primary">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Botões de Navegação */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white text-gray-600 rounded-full hover:bg-gray-100 transition-all flex items-center justify-center shadow-md"
              aria-label="Depoimento anterior"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Indicadores */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-gray-800 w-8' : 'bg-gray-400'
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white text-gray-600 rounded-full hover:bg-gray-100 transition-all flex items-center justify-center shadow-md"
              aria-label="Próximo depoimento"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="mt-20 grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {animatedNumbers.clients.toLocaleString('pt-BR')}+
            </div>
            <div className="text-gray-600">Clientes Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {animatedNumbers.consultations >= 1000000 ? '1M+' : `${Math.floor(animatedNumbers.consultations / 1000)}K+`}
            </div>
            <div className="text-gray-600">Consultas Realizadas</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {animatedNumbers.uptime}%
            </div>
            <div className="text-gray-600">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {animatedNumbers.rating}/5
            </div>
            <div className="text-gray-600">Avaliação Média</div>
          </div>
        </div>
      </div>
    </section>
  )
}
