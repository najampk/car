import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brandIndigo: '#262a98',
        brandIndigoLite: '#3e47dd'
      },
      fontFamily: {
        titillium: ['"Titillium Web"', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.08)'
      }
    }
  },
  plugins: []
} satisfies Config