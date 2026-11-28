import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F7F6F2',
          elevated: '#FFFFFF',
          muted: '#EFECE5',
          border: '#E2DFD6',
        },
        ink: {
          DEFAULT: '#111110',
          secondary: '#52524C',
          muted: '#73726B',
          border: '#272724',
        },
        signal: {
          DEFAULT: '#C84B28',
          hover: '#AE3D1D',
          soft: '#FDF1ED',
        },
        emerald: {
          live: '#15803D',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
