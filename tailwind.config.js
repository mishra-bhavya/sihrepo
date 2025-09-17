/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        primary: '#0ea5e9',
        accent: '#f59e0b'
      },
      boxShadow: {
        glow: '0 0 30px rgba(14,165,233,0.5)'
      },
      backgroundImage: {
        'grid':
          'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '24px 24px, 12px 12px',
      },
    },
  },
  plugins: [],
}
