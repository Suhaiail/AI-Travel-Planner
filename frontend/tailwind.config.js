/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        sand: {
          50:  '#fdf8f0',
          100: '#f9edd8',
          200: '#f2d9b0',
          300: '#e8c07e',
          400: '#dca04e',
          500: '#d08530',
          600: '#b86a22',
          700: '#96511d',
          800: '#7a421e',
          900: '#65381c',
        },
        ocean: {
          50:  '#eef7ff',
          100: '#d9edff',
          200: '#bbdffe',
          300: '#8bcbfd',
          400: '#53aff9',
          500: '#2b90f5',
          600: '#1571ea',
          700: '#1059d7',
          800: '#1348ae',
          900: '#153f8a',
        },
        dusk: {
          50:  '#f4f1fb',
          100: '#ebe4f7',
          200: '#d8ccf0',
          300: '#bba8e4',
          400: '#9b7dd4',
          500: '#7f5ac3',
          600: '#6b43aa',
          700: '#59348e',
          800: '#4b2e76',
          900: '#3f2861',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'shimmer': 'shimmer 1.8s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #312e81 70%, #1e3a5f 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
      },
    },
  },
  plugins: [],
}
