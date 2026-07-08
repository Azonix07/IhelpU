import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        brand: {
          DEFAULT: 'hsl(var(--brand))',
          50: '#eff4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b6fd',
          400: '#608ff9',
          500: '#3b6bf5',
          600: '#2a4ee8',
          700: '#233dd1',
          800: '#2335a8',
          900: '#1f2e7e',
          950: '#161e4e',
        },
        warm: {
          DEFAULT: 'hsl(var(--warm))',
          50: '#fff5ed',
          100: '#ffe7d3',
          200: '#ffcca7',
          300: '#ffa770',
          400: '#ff7838',
          500: '#ff5511',
          600: '#f23d07',
          700: '#c92e08',
          800: '#9f2710',
          900: '#7f2310',
          950: '#450f06',
        },
        gold: {
          DEFAULT: 'hsl(var(--gold))',
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fee08a',
          300: '#fdc54d',
          400: '#fbac24',
          500: '#f49e0c',
          600: '#d97f07',
          700: '#b45d09',
          800: '#92480f',
          900: '#783b10',
          950: '#451e04',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        primary: {
          DEFAULT: 'hsl(var(--brand))',
          50: '#eff4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b6fd',
          400: '#608ff9',
          500: '#3b6bf5',
          600: '#2a4ee8',
          700: '#233dd1',
          800: '#2335a8',
          900: '#1f2e7e',
          950: '#161e4e',
        },
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        border: 'hsl(var(--border))',
        card: 'hsl(var(--card))',
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(15,23,42,0.06)',
        'card': '0 8px 24px -8px rgba(15,23,42,0.1)',
        'card-hover': '0 16px 40px -12px rgba(15,23,42,0.15)',
        'elevated': '0 24px 50px -16px rgba(0,0,0,0.2)',
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
