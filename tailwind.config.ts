import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#03020a',
        bg2:     '#06040f',
        bg3:     '#0a0818',
        purple:  '#9b5de5',
        purple2: '#c77dff',
        blue:    '#4cc9f0',
        blue2:   '#7b2fff',
        cyan:    '#00f5ff',
        gold:    '#f0a500',
        red:     '#ff073a',
        neon:    '#b14aed',
      },
      fontFamily: {
        cinzel:  ['var(--font-cinzel)', 'serif'],
        rajdhani:['var(--font-rajdhani)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float':      'float 6s ease-in-out infinite',
        'scan':       'scan 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-20px)' },
        },
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
