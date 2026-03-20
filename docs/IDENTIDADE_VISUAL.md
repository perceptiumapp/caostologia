# Identidade Visual - Caostologia

Este documento explica como alterar as cores e a identidade visual do projeto de forma simples e centralizada.

## Alterando Cores

### Método 1: Variáveis CSS (Recomendado)

Edite o arquivo `src/styles/globals.css` na seção `:root`:

```css
:root {
  /* Cores Principais - EDITE AQUI */
  --color-primary: #000000;        /* Fundo principal */
  --color-secondary: #1F1F1F;      /* Cards e seções */
  --color-accent: #D4A017;         /* Cor de destaque (dourado) */
  --color-text: #FFFFFF;           /* Texto principal */
  
  /* Variações */
  --color-accent-light: #E8B84A;   /* Hover */
  --color-accent-dark: #B8860B;    /* Active */
  
  /* RGB para transparências */
  --color-accent-rgb: 212, 160, 23;
}
```

### Método 2: Tailwind Config

Edite `tailwind.config.js` para adicionar novas cores:

```javascript
colors: {
  primary: 'var(--color-primary)',
  secondary: 'var(--color-secondary)',
  accent: 'var(--color-accent)',
  text: 'var(--color-text)',
}
```

## Arquivos de Tema

| Arquivo | Propósito |
|---------|-----------|
| `src/styles/globals.css` | Variáveis CSS e estilos globais |
| `src/styles/theme.ts` | Design tokens TypeScript |
| `tailwind.config.js` | Configuração do Tailwind |

## Paleta de Cores Atual

| Cor | Hex | Uso |
|-----|-----|-----|
| Primary | `#000000` | Fundo principal |
| Secondary | `#1F1F1F` | Cards, seções alternadas |
| Accent | `#D4A017` | Destaques, botões, links |
| Accent Light | `#E8B84A` | Hover states |
| Accent Dark | `#B8860B` | Active states |
| Text | `#FFFFFF` | Texto principal |
| Text Muted | `rgba(255,255,255,0.7)` | Texto secundário |

## Tipografia

### Fontes Principais

- **Display**: Playfair Display, Cinzel (títulos)
- **Body**: Inter, Poppins (texto)

### Tamanhos Responsivos

```css
h1 { @apply text-3xl sm:text-4xl md:text-5xl lg:text-6xl; }
h2 { @apply text-2xl sm:text-3xl md:text-4xl; }
h3 { @apply text-xl sm:text-2xl md:text-3xl; }
```

## Classes Utilitárias

### Botões

```html
<button class="btn-primary">Botão Primário</button>
<button class="btn-secondary">Botão Secundário</button>
<button class="btn-ghost">Botão Ghost</button>
```

### Cards

```html
<div class="card">Card padrão</div>
<div class="card-accent">Card com destaque</div>
```

### Inputs

```html
<input class="input" placeholder="Input padrão" />
<input class="input-error" placeholder="Input com erro" />
```

### Textos

```html
<span class="text-gradient">Texto com gradiente</span>
<span class="text-muted">Texto secundário</span>
<span class="text-subtle">Texto terciário</span>
```

### Seções

```html
<section class="section">Seção padrão (py-12/16/20)</section>
<section class="section-alt">Seção alternada com bg</section>
```

### Efeitos

```html
<div class="glow">Elemento com glow</div>
<div class="glass">Elemento com glass morphism</div>
```

## Breakpoints

| Prefixo | Tamanho | Dispositivo |
|---------|---------|-------------|
| (nenhum) | < 640px | Mobile |
| `sm:` | ≥ 640px | Mobile grande |
| `md:` | ≥ 768px | Tablet |
| `lg:` | ≥ 1024px | Desktop pequeno |
| `xl:` | ≥ 1280px | Desktop |
| `2xl:` | ≥ 1536px | Desktop grande |

## Exemplo: Mudando para Tema Azul

```css
:root {
  --color-primary: #0A0A1A;
  --color-secondary: #1A1A2E;
  --color-accent: #4A90D9;
  --color-accent-light: #6BA3E0;
  --color-accent-dark: #3A7BC8;
  --color-accent-rgb: 74, 144, 217;
  --color-text: #FFFFFF;
}
```

## Exemplo: Mudando para Tema Verde

```css
:root {
  --color-primary: #0A1A0A;
  --color-secondary: #1A2E1A;
  --color-accent: #4AD979;
  --color-accent-light: #6BE093;
  --color-accent-dark: #3AC868;
  --color-accent-rgb: 74, 217, 121;
  --color-text: #FFFFFF;
}
```
