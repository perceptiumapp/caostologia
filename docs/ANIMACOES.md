# Sistema de Animações - Caostologia

## Visão Geral

Sistema de animações imersivas usando **Framer Motion** + **TailwindCSS**.
Projetado para criar uma experiência elegante e mística.

## Instalação

```bash
npm install framer-motion
```

## Componentes Disponíveis

### 1. PageTransition

Wrapper para páginas com fade e glow inicial.

```tsx
import { PageTransition } from '@/components/animations'

export default function Page() {
  return (
    <PageTransition enableGlow={true}>
      {/* Conteúdo da página */}
    </PageTransition>
  )
}
```

**Props:**
- `enableGlow`: Adiciona brilho dourado ao carregar (default: true)

---

### 2. AnimatedContainer

Container com animação de entrada.

```tsx
import { AnimatedContainer } from '@/components/animations'

<AnimatedContainer 
  delay={0.2}           // Atraso em segundos
  duration={0.5}        // Duração da animação
  direction="up"        // up | down | left | right | none
  once={true}           // Animar apenas uma vez
>
  <div>Conteúdo</div>
</AnimatedContainer>
```

---

### 3. AnimatedText

Texto com animações elegantes, incluindo efeito palavra por palavra.

```tsx
import { AnimatedText } from '@/components/animations'

<AnimatedText 
  as="h1"              // h1 | h2 | h3 | h4 | p | span
  type="words"         // fade | slide | words
  delay={0.2}
>
  Texto animado palavra por palavra
</AnimatedText>
```

---

### 4. AnimatedCard

Card com hover effects.

```tsx
import { AnimatedCard } from '@/components/animations'

<AnimatedCard 
  delay={0.1}
  hoverEffect="glow"   // lift | glow | border | none
  onClick={() => {}}   // Opcional
>
  <p>Conteúdo do card</p>
</AnimatedCard>
```

---

### 5. AnimatedButton

Botão com micro-interações.

```tsx
import { AnimatedButton } from '@/components/animations'

<AnimatedButton 
  variant="primary"    // primary | secondary | ghost
  enableGlow={true}    // Glow no hover
  isLoading={false}
>
  Clique aqui
</AnimatedButton>
```

---

### 6. GlowEffect

Adiciona brilho pulsante a elementos.

```tsx
import { GlowEffect } from '@/components/animations'

<GlowEffect 
  intensity="medium"   // low | medium | high
  pulseSpeed={2}       // Duração do ciclo em segundos
>
  <div>Elemento com glow</div>
</GlowEffect>
```

---

### 7. StepTransition

Transição entre etapas de wizard.

```tsx
import { StepTransition } from '@/components/animations'

<StepTransition 
  stepKey={currentStep}  // Chave única do step
  direction="auto"       // auto | forward | backward
>
  {/* Conteúdo do step atual */}
</StepTransition>
```

---

### 8. AnimatedStepIndicator

Indicador de progresso animado.

```tsx
import { AnimatedStepIndicator } from '@/components/animations'

const steps = [
  { id: 1, label: 'Dados Pessoais' },
  { id: 2, label: 'Perguntas' },
  { id: 3, label: 'Confirmação' },
]

<AnimatedStepIndicator 
  steps={steps}
  currentStep={2}
/>
```

---

## Variantes Reutilizáveis

Importe variantes pré-configuradas para motion components:

```tsx
import { 
  fadeIn,
  fadeInUp,
  fadeInLeft,
  scaleIn,
  staggerContainer,
  staggerItem,
  smoothTransition,
  springTransition,
} from '@/components/animations'

<motion.div variants={fadeInUp} initial="hidden" animate="visible">
  Conteúdo
</motion.div>
```

---

## Ajustes de Timing

### Transições Padrão

| Tipo | Uso | Configuração |
|------|-----|--------------|
| `smoothTransition` | Maioria das animações | duration: 0.4s, easeOutQuad |
| `springTransition` | Elementos interativos | stiffness: 200, damping: 20 |
| `dramaticTransition` | Hero sections | duration: 0.7s, easeOutExpo |

### Modificando Velocidade

```tsx
// Mais rápido
<AnimatedContainer duration={0.3}>

// Mais lento
<AnimatedContainer duration={0.7}>

// Com delay
<AnimatedContainer delay={0.5}>
```

### Modificando Easing

Para spring animations, ajuste no arquivo `variants.ts`:

```ts
export const springTransition: Transition = {
  type: 'spring',
  stiffness: 300,  // Maior = mais rápido
  damping: 25,     // Maior = menos bounce
}
```

---

## Acessibilidade

Todos os componentes respeitam `prefers-reduced-motion`:

```tsx
const prefersReducedMotion = useReducedMotion()

if (prefersReducedMotion) {
  // Renderiza versão sem animação
}
```

---

## Performance

### Boas Práticas

1. **Use transform/opacity** - Animações são GPU-accelerated
2. **Evite layout animations** - Não anime width/height diretamente
3. **Use `once: true`** - Para animações que não precisam repetir
4. **Limite stagger** - Máximo 10-15 itens com delay

### Otimizações Aplicadas

- Animações baseadas em `transform` e `opacity`
- `will-change` aplicado automaticamente pelo Framer Motion
- Viewport detection para animações on-scroll
- Reduced motion support nativo

---

## Cores de Glow

As cores de glow são baseadas na variável `--color-accent`:

```css
/* Glow padrão */
box-shadow: 0 0 20px rgba(212, 160, 23, 0.3);

/* Para mudar, edite em globals.css */
--color-accent-rgb: 212, 160, 23;
```
