/**
 * Componente ClinicBackground - SVG de fundo com design de clínica moderna
 */
export default function ClinicBackground() {
  return (
    <svg
      viewBox="0 0 800 1000"
      className="absolute inset-0 w-full h-full opacity-40"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Paredes */}
      <rect width="800" height="1000" fill="#f0f9ff" />

      {/* Parede lateral esquerda - gradiente */}
      <rect x="0" y="0" width="100" height="1000" fill="#e0f2fe" opacity="0.6" />

      {/* Parede de fundo */}
      <rect x="100" y="0" width="600" height="800" fill="#f5f9ff" />

      {/* Porta - Esquerda */}
      <rect x="120" y="400" width="100" height="300" fill="#d2691e" stroke="#8b4513" strokeWidth="2" />
      <circle cx="200" cy="550" r="6" fill="#c0c0c0" />

      {/* Porta - Direita */}
      <rect x="680" y="450" width="80" height="280" fill="#d2691e" stroke="#8b4513" strokeWidth="2" />
      <circle cx="750" cy="590" r="5" fill="#c0c0c0" />

      {/* Janela - Esquerda alta */}
      <rect x="250" y="80" width="120" height="100" fill="#87ceeb" stroke="#4682b4" strokeWidth="3" />
      <line x1="310" y1="80" x2="310" y2="180" stroke="#4682b4" strokeWidth="2" />
      <line x1="250" y1="130" x2="370" y2="130" stroke="#4682b4" strokeWidth="2" />

      {/* Janela - Centro */}
      <rect x="450" y="100" width="130" height="110" fill="#87ceeb" stroke="#4682b4" strokeWidth="3" />
      <line x1="515" y1="100" x2="515" y2="210" stroke="#4682b4" strokeWidth="2" />
      <line x1="450" y1="155" x2="580" y2="155" stroke="#4682b4" strokeWidth="2" />

      {/* Prateleira/Nicho com equipamentos - Parede de fundo */}
      <rect x="300" y="250" width="200" height="80" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
      
      {/* Objetos na prateleira */}
      <rect x="320" y="270" width="30" height="50" fill="#3b82f6" opacity="0.7" rx="2" />
      <rect x="370" y="280" width="25" height="40" fill="#0ea5e9" opacity="0.7" rx="2" />
      <circle cx="420" cy="300" r="15" fill="#06b6d4" opacity="0.7" />
      <rect x="450" y="275" width="35" height="45" fill="#3b82f6" opacity="0.7" rx="2" />

      {/* Mesa de recepção - inferior esquerda */}
      <rect x="150" y="700" width="180" height="120" fill="#d4af8a" stroke="#8b7355" strokeWidth="2" />
      <line x1="150" y1="740" x2="330" y2="740" stroke="#8b7355" strokeWidth="2" />
      
      {/* Objetos na mesa */}
      <rect x="170" y="710" width="15" height="30" fill="#059669" />
      <circle cx="250" cy="720" r="12" fill="#dc2626" />
      <rect x="280" y="712" width="30" height="25" fill="#1f2937" />

      {/* Cadeira giratória - direita */}
      <circle cx="650" cy="750" r="40" fill="#1f2937" opacity="0.6" stroke="#111827" strokeWidth="2" />
      <line x1="650" y1="790" x2="650" y2="850" stroke="#4b5563" strokeWidth="8" />
      <circle cx="650" cy="860" r="15" fill="#4b5563" />

      {/* Planta decorativa - esquerda */}
      <ellipse cx="80" cy="850" rx="25" ry="40" fill="#059669" />
      <ellipse cx="60" cy="830" rx="12" ry="25" fill="#10b981" />
      <ellipse cx="100" cy="835" rx="12" ry="25" fill="#10b981" />
      <rect x="75" y="880" width="10" height="40" fill="#78350f" />

      {/* Planta decorativa - direita */}
      <ellipse cx="720" cy="780" rx="20" ry="35" fill="#059669" />
      <ellipse cx="705" cy="765" rx="10" ry="20" fill="#10b981" />
      <ellipse cx="735" cy="768" rx="10" ry="20" fill="#10b981" />
      <rect x="715" y="815" width="8" height="35" fill="#78350f" />

      {/* Quadros na parede - Centro superior */}
      <rect x="320" y="150" width="60" height="60" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <rect x="325" y="155" width="50" height="50" fill="#dbeafe" opacity="0.5" />

      <rect x="420" y="160" width="60" height="60" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <rect x="425" y="165" width="50" height="50" fill="#dbeafe" opacity="0.5" />

      {/* Iluminação - Spots no teto */}
      <circle cx="250" cy="20" r="8" fill="#fbbf24" opacity="0.7" />
      <circle cx="400" cy="20" r="8" fill="#fbbf24" opacity="0.7" />
      <circle cx="550" cy="20" r="8" fill="#fbbf24" opacity="0.7" />

      {/* Moldura/Rodapé */}
      <rect x="0" y="950" width="800" height="50" fill="#cbd5e1" opacity="0.4" />
      <line x1="0" y1="950" x2="800" y2="950" stroke="#94a3b8" strokeWidth="2" />

      {/* Sombra/Profundidade - Piso */}
      <defs>
        <linearGradient id="floorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#e0f2fe', stopOpacity: 0.3 }} />
          <stop offset="100%" style={{ stopColor: '#0284c7', stopOpacity: 0.1 }} />
        </linearGradient>
      </defs>
      <rect x="0" y="800" width="800" height="200" fill="url(#floorGradient)" />
    </svg>
  )
}
