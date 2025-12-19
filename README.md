# DotClinic - Sistema de Gestão para Clínicas

Sistema completo de gestão para clínicas médicas e odontológicas desenvolvido em Next.js 15 com TypeScript.
Design clean e profissional inspirado no DotClinic.

## 🚀 Tecnologias

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização responsive
- **React 18** - Biblioteca UI

## 📋 Funcionalidades

- ✅ Landing page moderna e clean
- ✅ Hero section com cards flutuantes e animações
- ✅ Dashboard mockup com métricas visuais
- ✅ Seção de Features/Recursos (6 cards principais)
- ✅ Depoimentos de clientes com carousel
- ✅ FAQ com accordion interativo
- ✅ Modal de solicitação de demonstração
- ✅ Formulário de contato validado
- ✅ Botão flutuante do WhatsApp
- ✅ Menu responsivo para mobile
- ✅ Design 100% responsivo

## 🎨 Cores do Tema

- **Primary (Verde Menta)**: `#8fefbc`
- **Background (Branco/Cinza)**: `#ffffff` / `#f9fafb`
- **Text (Cinza Escuro)**: `#1f2937` / `#374151`
- **Footer (Cinza Escuro)**: `#111827`

## 📦 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no navegador

## 🏗️ Estrutura do Projeto

```
DotClinic/
├── app/
│   ├── globals.css          # Estilos globais
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Página inicial
├── components/
│   ├── Header.tsx            # Cabeçalho/Navegação
│   ├── Hero.tsx              # Seção Hero
│   ├── Features.tsx          # Seção de Features
│   ├── Testimonials.tsx      # Depoimentos
│   ├── FAQ.tsx               # Perguntas Frequentes
│   ├── Footer.tsx            # Rodapé
│   └── DemoModal.tsx         # Modal de demonstração
├── logos/                    # Logos do projeto
├── public/                   # Arquivos públicos
├── next.config.js            # Configuração Next.js
├── tailwind.config.ts        # Configuração Tailwind
├── tsconfig.json             # Configuração TypeScript
└── package.json              # Dependências

```

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- 📱 Mobile (< 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 🎯 Componentes Principais

### Header
- Navegação limpa e clean
- Menu dropdown com submenu
- Botões de ação estilizados
- Menu mobile hamburger responsivo

### Hero ⭐
- Layout em 2 colunas
- Título com quebras de linha e destaque verde
- 3 bullet points com estatísticas
- Cards flutuantes com animações:
  - Card de Agendamentos (450)
  - Card de Resumo Financeiro
  - Card de Atendimentos com gráfico circular
  - Card de Gráfico de barras (12 meses)
- Placeholder para imagem de profissional

### Features
- Grid de 6 cards de recursos
- Ícones SVG customizados
- Listas detalhadas de benefícios
- CTA final com fundo suave

### Testimonials
- Carousel com 3 depoimentos visíveis
- 7 depoimentos no total
- Navegação por setas e indicadores
- Avaliações com estrelas
- Stats de clientes no final

### FAQ
- Accordion totalmente funcional
- 6 perguntas frequentes
- Animação suave de abertura/fechamento
- CTAs de contato no final

### DemoModal
- Formulário de 6 campos
- Validação em tempo real
- Máscaras de input (telefone)
- Feedback de sucesso/erro
- Botões WhatsApp e Submit

## 🔧 Personalização

### Alterar Logo
Substitua os arquivos em `/logos/` pelos seus próprios logos.

### Alterar Cores
Edite o arquivo `tailwind.config.ts`:
```typescript
colors: {
  primary: '#8fefbc',    // Sua cor primária
  secondary: '#2b3348',  // Sua cor secundária
  accent: '#f57878',     // Sua cor de destaque
}
```

### Alterar WhatsApp
Procure por `5511999999999` nos arquivos e substitua pelo seu número.

## 📝 Scripts Disponíveis

```bash
npm run dev      # Executa em modo desenvolvimento
npm run build    # Cria build de produção
npm run start    # Inicia servidor de produção
npm run lint     # Executa linter
```

## 🌐 Deploy

### Vercel (Recomendado)
```bash
npm run build
vercel --prod
```

### Outros servidores
```bash
npm run build
npm run start
```

## 📄 Licença

Este projeto foi desenvolvido para DotClinic.

## 🤝 Suporte

Para suporte, entre em contato via:
- 📧 Email: contato@dotclinic.com
- 💬 WhatsApp: (11) 99999-9999

---

Desenvolvido com ❤️ para DotClinic
