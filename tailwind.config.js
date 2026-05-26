/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Class-strategy dark mode — useTheme adds/removes `.dark` on <html>.
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // Serif display for the restaurant feel; Inter for body.
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Warm restaurant palette — cream + charcoal + terracotta.
        cream: '#faf8f3',
        bone: '#f5f1ea',
        warmline: '#e8e1d4',
        ink: '#1c1814',
        char: '#2a2520',
        smoke: '#6b6359',
        terracotta: '#c25e3a',
        copper: '#b8975a',
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(28,24,20,0.05), 0 8px 24px -12px rgba(28,24,20,0.08)',
        elevated:
          '0 2px 4px rgba(28,24,20,0.06), 0 24px 60px -24px rgba(28,24,20,0.14)',
        glass: '0 8px 24px -12px rgba(28,24,20,0.1)',
      },
    },
  },
  plugins: [],
};
