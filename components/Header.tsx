'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

/**
 * Componente Header - Barra de navegação principal do site
 * Inclui logo, menu de navegação, botões de ação e menu mobile responsivo
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Toggle para abrir/fechar menu mobile
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Links de navegação das seções
  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Funcionalidades', href: '#funcionalidades' },
    { name: 'Recursos', href: '#recursos' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'FAQ', href: '#faq' },
  ]

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50 border-b border-gray-200">
      <nav className="container-custom py-7 md:py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <Image
                src="/logos/logo.png.jpg"
                alt="DotClinic Logo"
                width={140}
                height={40}
                className="h-11 md:h-10 w-auto"
                priority
              />
              <span className="text-xl md:text-xl font-bold text-gray-800">Dot.Clinic</span>
            </Link>
          </div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="text-gray-700 hover:text-primary font-medium transition-colors text-base"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Botões de Ação Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de falar com a equipe sobre o DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-10 py-3.5 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 font-semibold text-base group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Iniciar Conversa
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500" />
            </a>
          </div>

          {/* Botão Menu Mobile */}
          <button
            className="lg:hidden text-gray-800 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-3 mb-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="text-gray-700 hover:text-primary font-medium transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
            {/* Botão Mobile */}
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de falar com a equipe sobre o DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-6 py-4 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 font-semibold text-center text-base group relative overflow-hidden"
            >
              <span className="relative z-10">Iniciar Conversa</span>
              <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500" />
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
