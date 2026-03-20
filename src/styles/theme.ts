/**
 * CAOSTOLOGIA - DESIGN TOKENS
 * =========================
 * 
 * Este arquivo centraliza toda a identidade visual do projeto.
 * Para alterar cores, tipografia ou espaçamentos, modifique apenas este arquivo.
 * 
 * As variáveis CSS são definidas em globals.css e consumidas pelo Tailwind.
 */

// ============================================================================
// PALETA DE CORES
// ============================================================================

export const colors = {
  // Cores Principais
  primary: {
    DEFAULT: '#000000',    // Preto - Fundo principal
    light: '#0A0A0A',      // Preto suave
    dark: '#000000',       // Preto puro
  },
  
  secondary: {
    DEFAULT: '#1F1F1F',    // Cinza escuro - Cards e seções
    light: '#2A2A2A',      // Cinza médio
    dark: '#141414',       // Cinza mais escuro
  },
  
  accent: {
    DEFAULT: '#D4A017',    // Dourado - Cor de destaque principal
    light: '#E8B84A',      // Dourado claro (hover)
    dark: '#B8860B',       // Dourado escuro
    muted: '#D4A01733',    // Dourado com 20% opacidade
  },
  
  text: {
    DEFAULT: '#FFFFFF',    // Branco - Texto principal
    muted: '#FFFFFFB3',    // Branco 70% - Texto secundário
    subtle: '#FFFFFF66',   // Branco 40% - Texto terciário
  },
  
  // Estados
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
} as const

// ============================================================================
// TIPOGRAFIA
// ============================================================================

export const typography = {
  // Famílias de Fontes
  fonts: {
    display: '"Playfair Display", "Cinzel", Georgia, serif',  // Títulos
    body: '"Inter", "Poppins", system-ui, sans-serif',        // Texto
    serif: '"Playfair Display", Georgia, serif',              // Serifada
    sans: '"Inter", system-ui, sans-serif',                   // Sans-serif
  },
  
  // Tamanhos de Fonte (em rem)
  sizes: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
    '7xl': '4.5rem',    // 72px
  },
  
  // Pesos de Fonte
  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Altura de Linha
  lineHeights: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
} as const

// ============================================================================
// ESPAÇAMENTOS
// ============================================================================

export const spacing = {
  container: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  section: {
    sm: '3rem',      // 48px - py-12
    md: '4rem',      // 64px - py-16
    lg: '5rem',      // 80px - py-20
    xl: '6rem',      // 96px - py-24
  },
} as const

// ============================================================================
// BORDAS E SOMBRAS
// ============================================================================

export const borders = {
  radius: {
    sm: '0.25rem',    // 4px
    DEFAULT: '0.5rem', // 8px
    lg: '0.75rem',    // 12px
    xl: '1rem',       // 16px
    full: '9999px',   // Circular
  },
  
  width: {
    DEFAULT: '1px',
    2: '2px',
    4: '4px',
  },
} as const

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  glow: '0 0 20px rgba(212, 160, 23, 0.3)',      // Glow dourado
  'glow-lg': '0 0 40px rgba(212, 160, 23, 0.4)', // Glow dourado intenso
} as const

// ============================================================================
// BREAKPOINTS (para referência - usados no Tailwind)
// ============================================================================

export const breakpoints = {
  sm: '640px',   // Celular grande
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop pequeno
  xl: '1280px',  // Desktop
  '2xl': '1536px', // Desktop grande
} as const

// ============================================================================
// ANIMAÇÕES
// ============================================================================

export const animations = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },
  
  easing: {
    DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const

// ============================================================================
// COMPONENTES - ESTILOS BASE
// ============================================================================

export const components = {
  button: {
    primary: {
      bg: 'bg-accent',
      text: 'text-primary',
      hover: 'hover:bg-accent-light',
      focus: 'focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary',
    },
    outline: {
      bg: 'bg-transparent',
      text: 'text-accent',
      border: 'border-2 border-accent',
      hover: 'hover:bg-accent hover:text-primary',
    },
  },
  
  card: {
    bg: 'bg-secondary',
    border: 'border border-accent/20',
    hover: 'hover:border-accent/40',
    padding: 'p-6',
    radius: 'rounded-lg',
  },
  
  input: {
    bg: 'bg-secondary',
    border: 'border border-accent/30',
    text: 'text-text',
    placeholder: 'placeholder:text-text-subtle',
    focus: 'focus:ring-2 focus:ring-accent focus:border-accent',
  },
} as const

// ============================================================================
// EXPORT PRINCIPAL
// ============================================================================

const theme = {
  colors,
  typography,
  spacing,
  borders,
  shadows,
  breakpoints,
  animations,
  components,
} as const

export default theme
