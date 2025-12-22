'use client'

import { useState, useEffect, useRef } from 'react'
import { TestimonialsColumn } from "@/components/ui/testimonials-columns";
import { motion } from "framer-motion";

/**
 * Componente Testimonials - Seção de depoimentos de clientes
 * Exibe avaliações e opiniões reais de usuários do sistema
 */
export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedNumbers, setAnimatedNumbers] = useState({
    clients: 0,
    consultations: 0,
    uptime: 0,
    rating: 0
  })
  const statsRef = useRef<HTMLDivElement>(null)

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
      text: "O DotClinic transformou completamente a gestão do meu consultório. A facilidade de uso e os recursos completos me ajudaram a otimizar o atendimento aos pacientes.",
      image: "https://i.pravatar.cc/150?img=12",
      name: "Dr. João Silva",
      role: "Clínico Geral",
    },
    {
      text: "Excelente sistema! O prontuário eletrônico é muito intuitivo e o suporte é sempre rápido e eficiente. Recomendo para todos os colegas.",
      image: "https://i.pravatar.cc/150?img=5",
      name: "Dra. Maria Santos",
      role: "Pediatra",
    },
    {
      text: "A função de odontograma digital é incrível! Facilita muito a visualização e o acompanhamento dos tratamentos. Meus pacientes adoram a modernidade.",
      image: "https://i.pravatar.cc/150?img=33",
      name: "Dr. Carlos Oliveira",
      role: "Dentista",
    },
    {
      text: "A telemedicina integrada foi um diferencial durante a pandemia e continua sendo muito útil. Sistema completo e confiável.",
      image: "https://i.pravatar.cc/150?img=9",
      name: "Dra. Ana Costa",
      role: "Dermatologista",
    },
    {
      text: "O controle financeiro me ajudou a ter uma visão clara da saúde financeira da clínica. Relatórios detalhados e fáceis de entender.",
      image: "https://i.pravatar.cc/150?img=15",
      name: "Dr. Pedro Almeida",
      role: "Ortopedista",
    },
    {
      text: "A agenda online reduziu significativamente as faltas. Os pacientes recebem lembretes automáticos e podem confirmar pelo WhatsApp. Muito prático!",
      image: "https://i.pravatar.cc/150?img=47",
      name: "Dra. Juliana Lima",
      role: "Ginecologista",
    },
    {
      text: "Sistema robusto e seguro. Trabalho com dados sensíveis e tenho total confiança na proteção oferecida pelo DotClinic.",
      image: "https://i.pravatar.cc/150?img=60",
      name: "Dr. Ricardo Mendes",
      role: "Cardiologista",
    },
    {
      text: "A integração com laboratórios facilitou muito o envio de exames. Tudo ficou mais rápido e organizado.",
      image: "https://i.pravatar.cc/150?img=20",
      name: "Dra. Fernanda Rocha",
      role: "Médica de Família",
    },
    {
      text: "Recomendo o DotClinic! A facilidade para gerar relatórios e acompanhar métricas me ajuda a tomar decisões mais assertivas.",
      image: "https://i.pravatar.cc/150?img=68",
      name: "Dr. Rafael Souza",
      role: "Psiquiatra",
    },
  ];

  const firstColumn = testimonials.slice(0, 3);
  const secondColumn = testimonials.slice(3, 6);
  const thirdColumn = testimonials.slice(6, 9);

  return (
    <section className="bg-gradient-to-b from-white via-blue-50/30 to-white py-16 md:py-20 lg:py-32 relative overflow-hidden" id="depoimentos">
      <div className="container-custom z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-20"
        >
          <div className="flex justify-center">
            <div className="border-2 border-primary/30 bg-primary/5 py-2 px-5 rounded-full text-primary font-semibold text-sm">
              Depoimentos
            </div>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent mt-6 mb-5 text-center leading-tight" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
            O que nossos usuários dizem
          </h2>
          <p className="text-center text-lg md:text-xl lg:text-2xl text-gray-700 font-medium">
            Veja o que nossos clientes têm a dizer sobre nós.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-2" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
              {animatedNumbers.clients.toLocaleString('pt-BR')}+
            </div>
            <div className="text-gray-600 font-medium text-sm md:text-base">Clientes Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-2" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
              {animatedNumbers.consultations >= 1000000 ? '1M+' : `${Math.floor(animatedNumbers.consultations / 1000)}K+`}
            </div>
            <div className="text-gray-600 font-medium text-sm md:text-base">Consultas Realizadas</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-2" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
              {animatedNumbers.uptime}%
            </div>
            <div className="text-gray-600 font-medium text-sm md:text-base">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-2" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
              {animatedNumbers.rating}/5
            </div>
            <div className="text-gray-600 font-medium text-sm md:text-base">Avaliação Média</div>
          </div>
        </div>
      </div>
    </section>
  )
}
