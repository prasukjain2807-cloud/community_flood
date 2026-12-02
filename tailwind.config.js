/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#102A43',
        ocean: '#168AAD',
        cyan: '#22B8CF',
        lightbg: '#F4F9FC',
        alert: '#E63946',
        warn: '#F4A261',
        safe: '#2A9D8F',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
