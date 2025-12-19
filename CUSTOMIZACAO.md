# Guia de Customização - DotClinic

Este guia detalha como personalizar o site DotClinic para atender suas necessidades específicas.

## 📸 Adicionando Imagem Real no Hero

Atualmente, o Hero usa um placeholder cinza. Para adicionar uma imagem real de um profissional:

### Passo 1: Adicionar a imagem

Coloque sua imagem na pasta `public/images/`:
```
public/
  images/
    profissional-hero.jpg  (ou .png, .webp)
```

### Passo 2: Atualizar o componente Hero

Abra o arquivo [`components/Hero.tsx`](components/Hero.tsx) e localize a linha 70-75:

**ANTES:**
```tsx
<div className="w-[500px] h-[600px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-end justify-center overflow-hidden">
  <svg className="w-64 h-64 text-gray-400 mb-0" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
  </svg>
</div>
```

**DEPOIS:**
```tsx
import Image from 'next/image'  // Adicione no topo do arquivo

// Substitua o div placeholder por:
<div className="relative w-[500px] h-[600px] rounded-3xl overflow-hidden">
  <Image
    src="/images/profissional-hero.jpg"
    alt="Profissional de saúde"
    fill
    className="object-cover"
    priority
  />
</div>
```

## 🎨 Alterando Cores

### Mudar a cor primária (verde)

Edite [`tailwind.config.ts`](tailwind.config.ts):

```typescript
theme: {
  extend: {
    colors: {
      primary: '#8fefbc',  // Altere para sua cor
    },
  },
}
```

Sugestões de cores:
- Azul médico: `#4A90E2`
- Verde saúde: `#5FD068`
- Roxo moderno: `#9B59B6`

### Alterar fonte

Edite [`app/globals.css`](app/globals.css), linha 1:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

/* E depois: */
body {
  font-family: 'Inter', sans-serif;
}
```

## 📝 Alterando Textos

### Título do Hero

Abra [`components/Hero.tsx`](components/Hero.tsx) linha 29-34:

```tsx
<h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight text-gray-800">
  O software <br />
  <span className="text-primary">que resolve a</span><br />
  <span className="text-primary">gestão da</span><br />
  <span className="text-primary">clínica</span>
</h1>
```

Personalize o texto conforme sua necessidade.

### Bullet Points do Hero

Linha 43-56 do mesmo arquivo:

```tsx
<ul className="space-y-4 mb-10">
  <li>Reduza em até <strong>50% a falta de pacientes;</strong></li>
  <li>Aumente em até <strong>20% a receita</strong> com agendamentos online;</li>
  <li>Mais de <strong>35 mil usuários.</strong></li>
</ul>
```

### Features/Recursos

Abra [`components/Features.tsx`](components/Features.tsx) linha 13-108 para editar os cards de recursos.

Cada feature tem:
- `id`: identificador único
- `icon`: ícone SVG
- `title`: título do card
- `description`: descrição curta
- `benefits`: array de benefícios

## 📞 Alterando Contatos

### Número do WhatsApp

Procure por `5511999999999` e substitua em todos os arquivos:
- [`components/Hero.tsx`](components/Hero.tsx)
- [`components/FAQ.tsx`](components/FAQ.tsx)
- [`app/page.tsx`](app/page.tsx)

```tsx
// ANTES
href="https://wa.me/5511999999999"

// DEPOIS
href="https://wa.me/5511987654321"  // Seu número
```

### Links de Redes Sociais

Edite [`components/Footer.tsx`](components/Footer.tsx) linhas 30-70:

```tsx
<a href="https://facebook.com/suapagina" target="_blank">
<a href="https://instagram.com/seuinstagram" target="_blank">
<a href="https://linkedin.com/company/suaempresa" target="_blank">
<a href="https://youtube.com/@seucanal" target="_blank">
```

## 💬 Depoimentos

Edite [`components/Testimonials.tsx`](components/Testimonials.tsx) linha 11-48:

```tsx
const testimonials = [
  {
    id: 1,
    name: 'Dr. Seu Nome',
    role: 'Sua Especialidade',
    rating: 5,
    text: 'Seu depoimento aqui...',
    avatar: '👨‍⚕️'  // Emoji ou substitua por <Image>
  },
  // Adicione mais...
]
```

## ❓ Perguntas Frequentes (FAQ)

Edite [`components/FAQ.tsx`](components/FAQ.tsx) linha 18-37:

```tsx
const faqs = [
  {
    question: 'Sua pergunta aqui?',
    answer: 'Sua resposta detalhada aqui...'
  },
  // Adicione mais perguntas...
]
```

## 🎯 Cards Flutuantes do Hero

Para alterar os valores dos cards de métricas:

### Card de Agendamentos
Linha 79-94 de [`components/Hero.tsx`](components/Hero.tsx):
```tsx
<div className="text-4xl font-bold text-gray-800">450</div>  // Altere o número
```

### Card Financeiro
Linha 97-127:
```tsx
<span className="font-semibold text-gray-800">R$ 2.000,00</span>  // Seus valores
```

### Card de Atendimentos
Linha 130-161:
```tsx
<div className="text-3xl font-bold text-gray-800">1500</div>  // Total
<span className="ml-auto font-semibold">1400</span>  // Particular
<span className="ml-auto font-semibold">100</span>   // Convênios
```

## 📊 Gráfico de Barras

Linha 170-172:
```tsx
{[60, 75, 45, 85, 70, 90, 65, 80, 55, 95, 70, 100].map((height, i) => (
  // Altere os valores do array para mudar as alturas das barras
))}
```

## 🔐 Integrando o Formulário

O formulário de demonstração atualmente apenas simula o envio. Para integrar com backend:

Abra [`components/DemoModal.tsx`](components/DemoModal.tsx) linha 52-69:

**ANTES (simulação):**
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsSubmitting(true)

  await new Promise(resolve => setTimeout(resolve, 2000))  // Simulação

  setSubmitStatus('success')
}
```

**DEPOIS (integração real):**
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsSubmitting(true)

  try {
    const response = await fetch('/api/demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })

    if (response.ok) {
      setSubmitStatus('success')
    } else {
      setSubmitStatus('error')
    }
  } catch (error) {
    setSubmitStatus('error')
  } finally {
    setIsSubmitting(false)
  }
}
```

## 🚀 Dicas de Performance

1. **Otimize imagens**: Use WebP quando possível
2. **Lazy loading**: Componentes abaixo da dobra podem usar lazy loading
3. **Fontes**: Considere usar `next/font` para otimizar carregamento

## 📱 Testando Responsividade

```bash
# Teste em diferentes tamanhos
npm run dev
```

Abra DevTools (F12) e teste:
- Mobile: 375px, 414px
- Tablet: 768px, 1024px
- Desktop: 1280px, 1920px

## 🎨 Alterando Animações

Para ajustar velocidade das animações, edite [`app/globals.css`](app/globals.css):

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeInUp {
  animation: fadeInUp 0.6s ease-out;  /* Altere a duração aqui */
}
```

## 📦 Build para Produção

Antes de fazer deploy:

1. Teste o build:
```bash
npm run build
npm run start
```

2. Verifique erros de TypeScript:
```bash
npx tsc --noEmit
```

3. Otimize imagens na pasta `public/`

## 🆘 Suporte

Se tiver dúvidas:
1. Consulte a documentação do Next.js: https://nextjs.org/docs
2. Documentação do Tailwind CSS: https://tailwindcss.com/docs
3. Verifique os comentários no código (todos estão em português)

---

**Desenvolvido para DotClinic** 💚
