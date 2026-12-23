import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        obsidian: '#0A0A0A',
        overlay: 'rgba(14, 14, 16, 0.78)',
        brandAccent: '#818CF8',
        signalChampion: '#34D399',
        signalChurn: '#FB7185',
        signalPromotion: '#38BDF8',
        signalRebrand: '#FBBF24',
        signalNeutral: '#A1A1AA',
      },
      boxShadow: {
        'glow-champion': '0 0 32px -6px rgba(52, 211, 153, 0.35)',
        'glow-champion-strong': '0 0 40px -8px rgba(52, 211, 153, 0.32)',
        'glow-champion-pill': '0 0 24px -6px rgba(52, 211, 153, 0.30)',
        'glow-churn': '0 0 32px -6px rgba(251, 113, 133, 0.35)',
        'glow-promotion': '0 0 28px -6px rgba(56, 189, 248, 0.30)',
        'glow-rebrand': '0 0 28px -6px rgba(251, 191, 36, 0.25)',
        'glow-indigo': '0 0 28px -6px rgba(129, 140, 248, 0.32)',
        'overlay-depth': '0 24px 80px rgba(0, 0, 0, 0.85)',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'drawer-in': {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-up': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        'drawer-in': 'drawer-in 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-up': 'fade-up 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-soft': 'pulse-soft 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

