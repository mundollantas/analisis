import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        base: '#0B0F0C',
        forest: '#1E2F22',
        gold: '#D4B074',
        softGold: '#C7B28A',
        borderGold: 'rgba(212,176,116,0.22)'
      },
      boxShadow: {
        ambient: '0 0 0 1px rgba(212,176,116,0.1), 0 30px 80px rgba(0,0,0,0.55)',
        glow: '0 0 40px rgba(212,176,116,0.13)'
      },
      fontFamily: {
        sans: ['Avenir Next', 'Inter', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      backgroundImage: {
        'lab-grid': 'radial-gradient(circle at 1px 1px, rgba(199,178,138,0.08) 1px, transparent 0)',
        'ambient-radial': 'radial-gradient(1200px 480px at 70% -10%, rgba(212,176,116,0.2), transparent 70%)'
      },
      letterSpacing: {
        luxe: '0.2em'
      }
    }
  },
  darkMode: 'class',
  plugins: []
};

export default config;
