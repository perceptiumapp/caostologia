/** @type {import('tailwindcss').Config} */

/**
 * CAOSTOLOGIA — Design System
 * ============================
 *
 * Futurismo filosófico + Luxo minimalista
 * Paleta escura com dourado preciso
 */

module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
      },
    },

    extend: {
      colors: {
        // Semantic via CSS variables
        primary: {
          DEFAULT: 'var(--color-primary)',
          light: 'var(--color-primary-light)',
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)',
          light: 'var(--color-secondary-light)',
          dark: 'var(--color-secondary-dark)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-light)',
          dark: 'var(--color-accent-dark)',
        },
        text: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
          subtle: 'var(--color-text-subtle)',
          dark: 'var(--color-text-dark)',
        },

        // States
        success: 'var(--color-success)',
        error: 'var(--color-error)',
        warning: 'var(--color-warning)',
        info: 'var(--color-info)',

        // CAOSTOLOGIA Palette
        chaos: {
          50: '#F3EAD8',   // ivory
          100: '#E6D3A4',  // champagne
          200: '#C6A15B',  // gold luminous
          300: '#A9803A',  // gold ritual
          400: '#8A6A2F',  // gold burnt
          500: '#A7A29A',  // mist
          600: '#232428',  // mineral
          700: '#141416',  // graphite
          800: '#0B0B0D',  // deep black
          900: '#050505',  // absolute black
        },

        gold: {
          50: '#FAF5E8',
          100: '#F3EAD8',
          200: '#E6D3A4',
          300: '#D4BC82',
          400: '#C6A15B',
          500: '#A9803A',
          600: '#8A6A2F',
          700: '#6B5224',
          800: '#4D3B1A',
          900: '#2F2410',
          950: '#1A1409',
        },

        dark: {
          50: '#4A4A4E',
          100: '#3A3A3E',
          200: '#2D2D31',
          300: '#232428',
          400: '#1A1A1E',
          500: '#141416',
          600: '#0B0B0D',
          700: '#080809',
          800: '#050505',
          900: '#020202',
        },

        // Azul petróleo/teal atmosférico (extraído do vídeo)
        abyss: {
          50: '#B8D4DE',
          100: '#8ABBC9',
          200: '#5A9CAE',
          300: '#3D7A8C',
          400: '#2A5F6E',
          500: '#1E4A58',
          600: '#153A48',
          700: '#0D2A35',
          800: '#091E28',
          900: '#05141C',
          950: '#030D12',
        },
      },

      fontFamily: {
        display: [
          'Cormorant Garamond',
          'Playfair Display',
          'Georgia',
          'serif',
        ],
        serif: [
          'Cormorant Garamond',
          'Playfair Display',
          'Georgia',
          'serif',
        ],
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        body: [
          'Inter',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },

      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.7' }],
        'xl': ['1.25rem', { lineHeight: '1.6' }],
        '2xl': ['1.5rem', { lineHeight: '1.4' }],
        '3xl': ['1.875rem', { lineHeight: '1.3' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }],
        '5xl': ['3rem', { lineHeight: '1.15' }],
        '6xl': ['3.75rem', { lineHeight: '1.08' }],
        '7xl': ['4.5rem', { lineHeight: '1.05' }],
        '8xl': ['6rem', { lineHeight: '1' }],
      },

      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },

      maxWidth: {
        'prose': '60ch',
        '8xl': '88rem',
        '9xl': '96rem',
      },

      letterSpacing: {
        'ultrawide': '0.25em',
        'extreme': '0.4em',
      },

      borderWidth: {
        '1': '1px',
      },

      boxShadow: {
        'gold': '0 0 20px rgba(198, 161, 91, 0.08)',
        'gold-lg': '0 0 40px rgba(198, 161, 91, 0.12)',
        'gold-glow': '0 0 60px rgba(198, 161, 91, 0.15)',
        'gold-ray': '0 0 80px rgba(198, 161, 91, 0.2), 0 0 160px rgba(198, 161, 91, 0.08)',
        'inner-gold': 'inset 0 0 30px rgba(198, 161, 91, 0.05)',
        'abyss': '0 0 40px rgba(13, 42, 53, 0.4)',
        'abyss-glow': '0 0 60px rgba(21, 58, 72, 0.3), 0 0 120px rgba(13, 42, 53, 0.15)',
        'portal': '0 0 80px rgba(198, 161, 91, 0.12), 0 0 160px rgba(13, 42, 53, 0.2)',
        'dark': '0 4px 24px rgba(0, 0, 0, 0.6)',
        'dark-lg': '0 8px 40px rgba(0, 0, 0, 0.8)',
        'cinematic': '0 20px 80px rgba(0, 0, 0, 0.9), 0 0 40px rgba(13, 42, 53, 0.15)',
        'subtle': '0 1px 3px rgba(0, 0, 0, 0.3)',
      },

      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-gold': 'linear-gradient(135deg, #8A6A2F 0%, #C6A15B 50%, #8A6A2F 100%)',
        'gradient-dark-vertical': 'linear-gradient(180deg, #050505 0%, #141416 50%, #050505 100%)',
        'gradient-abyss': 'linear-gradient(180deg, #030D12 0%, #0D2A35 50%, #030D12 100%)',
        'gradient-portal': 'radial-gradient(ellipse at center, rgba(198,161,91,0.08) 0%, rgba(13,42,53,0.15) 40%, transparent 70%)',
        'shimmer': 'linear-gradient(90deg, transparent 0%, rgba(198, 161, 91, 0.06) 50%, transparent 100%)',
      },

      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'shimmer': 'shimmer 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'line-grow': 'lineGrow 1.5s ease-out',
        'counter': 'counter 2s ease-out',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(198, 161, 91, 0.05)' },
          '50%': { boxShadow: '0 0 40px rgba(198, 161, 91, 0.12)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        lineGrow: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },

      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
      },

      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },

      zIndex: {
        '60': '60',
        '70': '70',
        '100': '100',
      },
    },
  },
  plugins: [],
}
