// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        blob: {
          '0%': { transform: 'scale(1)' },
          '33%': { transform: 'scale(1.2)' },
          '66%': { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
      },
      backgroundImage: {
        'skills-gradient': 'linear-gradient(38.73deg, rgba(63, 171, 248, 0.15) 0%, rgba(63, 171, 248, 0) 50%), linear-gradient(141.27deg, rgba(0, 70, 209, 0) 50%, rgba(0, 70, 209, 0.15) 100%)',
      //  'skills-gradient': 'linear-gradient(to bottom, rgba(3, 7, 18, 1) 0%, rgba(3, 7, 18, 0.9) 40%, rgba(63, 171, 248, 0.08) 100%)',
      },
    },
  },
  plugins: [],
};
