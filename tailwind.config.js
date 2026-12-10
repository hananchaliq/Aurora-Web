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
        obsidian: '#060709',
        surface: '#0C0E13',
        elevated: '#141720',
        hairline: 'rgba(255,255,255,0.09)',
        // Disciplined product palette: crisp silver-white primary + subtle ice accent + muted semantic green
        cyan: '#8AD8F8',
        mint: '#7DE2B8',
        violet: '#A89BFF',
        emerald: '#22C55E',
      },
    },
  },
  plugins: [],
};
