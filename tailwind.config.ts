import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#09090B',
          elevated: '#111115',
          card: '#15151A',
          border: 'rgba(255, 255, 255, 0.09)',
        },
        alabaster: {
          DEFAULT: '#F5F2EB',
          secondary: '#A7A49D',
          muted: '#8E8A82',
        },
        ember: {
          DEFAULT: '#FF6B35',
          hover: '#FF814E',
          gold: '#F59E0B',
          soft: 'rgba(255, 107, 53, 0.14)',
        },
        emerald: {
          live: '#10B981',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'ember-gradient': 'linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%)',
        'obsidian-radial':
          'radial-gradient(circle at 50% 0%, rgba(255, 107, 53, 0.14), transparent 60%)',
      },
    },
  },
  plugins: [],
};

export default config;
