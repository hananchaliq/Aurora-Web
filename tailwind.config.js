/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#050608',
        surface: '#0C0E13',
        elevated: '#141720',
        cyan: '#5EE6FF',
        mint: '#47EBAD',
        violet: '#9D7DFF',
        emerald: '#1ED760',
      },
    },
  },
  plugins: [],
};
