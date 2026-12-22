/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#09090b',
          deep: '#0d0d11',
          card: '#16161b',
          border: '#27272e',
        },
      },
      borderRadius: {
        card: '16px',
        'card-lg': '20px',
      },
    },
  },
  plugins: [],
};
