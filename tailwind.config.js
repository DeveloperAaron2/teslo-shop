/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    fontFamily: {'monserrat': ['Monserrat','sans-serif']},
    extend: {
      animation : {
        fadeIn: 'fadeIn 0.7s easy-in-out'
      },
      keyframes: {
        fadeIn : {
          '0%' : {opacity: 0},
          '100%' : {opacity: 1},
        }
      }
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: ["night"],
  },
}

