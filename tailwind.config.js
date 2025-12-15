export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['SuisseIntl', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        base: '#0a0a0f',
        surface: '#12121a',
        line: 'rgba(255,255,255,0.08)',
        muted: '#9ca3af',
        accent: '#ff4d3a',
        ocean: '#0f2437',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        glow: '0 25px 60px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}