/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#7A5CFF',
          DEFAULT: '#4B1DFF',
          dark: '#3613C4',
        },
        accent: {
          light: '#FF9D4D',
          DEFAULT: '#F7780B',
          dark: '#C55E05',
        },
        ink: {
          light: '#3B3C8F',
          DEFAULT: '#232464',
          dark: '#171740',
        },
        surface: {
          DEFAULT: '#0E0E24',
          raised: '#16162F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
