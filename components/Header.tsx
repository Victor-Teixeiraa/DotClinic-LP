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

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50 border-b border-gray-100">
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logos/logo.png.jpg"
                alt="DotClinic Logo"
                width={180}
                height={50}
                className="h-12 w-auto"
                priority
              />
              <span className="text-2xl font-bold text-primary">DotClinic</span>
            </Link>
          </div>


          {/* Botões de Ação Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma demonstração do DotClinic."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all font-medium shadow-sm"
            >
              Solicitar Demonstração
            </a>
          </div>

          {/* Botão Menu Mobile */}
          <button
            className="lg:hidden text-secondary focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4 pt-4">
              {/* Botões Mobile */}
              <div className="flex flex-col space-y-2 pt-4">
                <a
                  href="https://wa.me/5511999999999?text=Olá! Gostaria de solicitar uma demonstração do DotClinic."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-6 py-2 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all font-medium text-center"
                >
                  Solicitar Demonstração
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
