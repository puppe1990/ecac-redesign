/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,css}'],
  important: '#ecac-redesign-root',
  theme: {
    extend: {
      colors: {
        ecac: {
          navy: '#071D41',
          blue: '#1351B4',
          gold: '#FFCD07',
          'gold-hover': '#E5B800',
          surface: '#F0F2F5',
        },
      },
      fontFamily: {
        sans: ['Rawline', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
