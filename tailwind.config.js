/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Themed tokens (values switch in :root / .dark, see styles/tailwind.css).
      colors: {
        bg: v('bg'),
        card: v('card'),
        primary: v('primary'),
        secondary: v('secondary'),
        border: v('border'),
        // Fixed brand colours (same in both themes).
        ink: '#0B1F33',
        dark: '#07121D',
        'dark-text': '#F4F3F0',
        water: '#0E7C9B',
        'water-light': '#38B6D8',
        accent: '#F26A1B',
        'accent-light': '#FF9B5E',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { container: '1440px' },
      transitionTimingFunction: { smooth: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        drip: {
          '0%': { transform: 'translateY(-8px) scale(0.6)', opacity: '0' },
          '20%': { opacity: '1' },
          '100%': { transform: 'translateY(90px) scale(1)', opacity: '0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        drip: 'drip 2.4s ease-in infinite',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};
