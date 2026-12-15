/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EC',
        ink: '#1E1A16',
        forest: '#1F4D3A',
        marigold: '#F4B63F',
        coral: '#E4572E',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
};
