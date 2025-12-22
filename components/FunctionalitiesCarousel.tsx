'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

interface FunctionalityItemProps {
  id: string
  icon: React.ReactNode
  title: string
  description: string
  image: string
  imageAlt: string
}

interface FunctionalitiesCarouselProps {
  functionalities: FunctionalityItemProps[]
}

export default function FunctionalitiesCarousel({ functionalities }: FunctionalitiesCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const { elementRef, isVisible } = useScrollAnimation()

  const totalItems = functionalities.length
  const isPlaceholder = functionalities[currentIndex]?.image.includes('placeholder')

  // Autoplay effect
  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalItems)
    }, 8000) // Muda a cada 8 segundos

    return () => clearInterval(interval)
  }, [autoplay, totalItems])

  const handlePrev = () => {
    setAutoplay(false)
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems)
  }

  const handleNext = () => {
    setAutoplay(false)
    setCurrentIndex((prev) => (prev + 1) % totalItems)
  }

  const handleDotClick = (index: number) => {
    setAutoplay(false)
    setCurrentIndex(index)
  }

  // Resume autoplay after user interaction
  useEffect(() => {
    if (!autoplay) {
      const timeout = setTimeout(() => setAutoplay(true), 5000)
      return () => clearTimeout(timeout)
    }
  }, [autoplay])

  const currentFunc = functionalities[currentIndex]

  return (
    <div
      ref={elementRef}
      className={`scroll-animate ${isVisible ? 'animate-fadeInUp' : ''} py-16 md:py-24 lg:py-32`}
    >
      <div className="relative">
        {/* Carousel Container */}
        <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-3xl shadow-2xl overflow-hidden border border-blue-100/50 backdrop-blur">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[500px] md:min-h-[650px]">
            {/* Imagem */}
            <div className="relative bg-gradient-to-br from-primary/10 via-blue-50 to-primary/5 flex items-center justify-center order-2 md:order-1 overflow-hidden">
              {/* Elementos decorativos de fundo */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200/10 rounded-full blur-3xl" />
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFunc.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full flex items-center justify-center p-8 relative z-10"
                >
                  {isPlaceholder ? (
                    <div className="text-center">
                      <div className="w-28 h-28 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-primary text-5xl shadow-lg">
                        {currentFunc.icon}
                      </div>
                      <p className="text-gray-500 text-sm">Imagem: {currentFunc.image}</p>
                    </div>
                  ) : (
                    <Image
                      src={currentFunc.image}
                      alt={currentFunc.imageAlt}
                      width={1200}
                      height={600}
                      className="w-full h-auto object-contain max-h-[550px] drop-shadow-lg"
                      priority
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Conteúdo */}
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 order-1 md:order-2 relative overflow-hidden">
              {/* Elemento decorativo */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-3xl" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFunc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6 }}
                  className="relative z-10"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <motion.div 
                      className="w-16 md:w-20 h-16 md:h-20 rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white flex items-center justify-center flex-shrink-0 text-3xl md:text-4xl shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {currentFunc.icon}
                    </motion.div>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-primary bg-clip-text text-transparent">
                      {currentFunc.title}
                    </h3>
                  </div>

                  <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-10 max-w-lg">
                    {currentFunc.description}
                  </p>

                  {/* Stats Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-blue-100/50 rounded-full border border-primary/20 mb-6">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm font-medium text-primary">{currentIndex + 1} de {totalItems}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-12 px-4 md:px-0 gap-6">
          <motion.button
            onClick={handlePrev}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-4 md:p-5 rounded-full bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-x-1 flex-shrink-0"
            aria-label="Anterior"
          >
            <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>

          {/* Dots */}
          <div className="flex gap-3 md:gap-4">
            {functionalities.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-primary to-blue-600 w-10 md:w-12 h-3 md:h-4 shadow-lg'
                    : 'bg-gray-300 hover:bg-gray-400 w-3 md:w-4 h-3 md:h-4'
                }`}
                whileHover={{ scale: 1.2 }}
                aria-label={`Ir para funcionalidade ${index + 1}`}
              />
            ))}
          </div>

          <motion.button
            onClick={handleNext}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-4 md:p-5 rounded-full bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg hover:shadow-xl transition-all hover:translate-x-1 flex-shrink-0"
            aria-label="Próximo"
          >
            <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
