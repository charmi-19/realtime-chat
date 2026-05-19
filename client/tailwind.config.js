/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#e4e4e7',
          100: '#c8c8cd',
          200: '#9e9ea7',
          300: '#71717a',
          400: '#52525b',
          500: '#3f3f46',
          600: '#2d2d33',
          700: '#27272a',
          800: '#1e1e21',
          900: '#18181b',
          950: '#09090b',
        },
        accent: {
          DEFAULT: '#22d3ee',
          dim: '#0e7490',
          bright: '#67e8f9',
        },
        success: '#4ade80',
        warning: '#fbbf24',
        danger: '#f87171',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
