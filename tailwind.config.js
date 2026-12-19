export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080B12',
        panel: '#0D121D',
        line: '#1C2635',
        accent: '#2663EB',
        neon: '#00FF9C',
        muted: '#8B97AC',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(38,99,235,0.25), 0 18px 60px -25px rgba(38,99,235,0.45)',
        neon: '0 0 0 1px rgba(0,255,156,0.18), 0 16px 50px -28px rgba(0,255,156,0.35)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(1200%)' } },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        float: 'float 5s ease-in-out infinite',
        scan: 'scan 8s linear infinite',
      },
    },
  },
  plugins: [],
}
