/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'sm': '400px',
      'md': '500px',
      'lg': '1024px',
    },
    extend: {
      colors: {
        'tosca': '#6EDAD6',
        'yellow': '#F5C92B',
        'black': '#232323',
        'gray2': '#D9D9D9',
        'gray': '#F5F5F4',
        'lightViolet': '#DDE1FF',
        'white': '#fff',
        'lightViolet': '#DDE1FF',
        'filtercolor': '#FFA800',
        'red': '#C94000',
        'orange': 'rgba(255, 168, 0, 1)',
        'form-background': 'rgba(110, 218, 214, 0.6)',
        'modal-background': 'rgba(110, 218, 214, 1)',
        'modal-backdrop': 'rgba(217, 217, 217, 0.6)',
        'cart-background': 'rgba(217, 217, 217, 1)',
        'blue': 'rgba(5, 54, 158, 1)',
        'total-price-color': 'rgba(58, 95, 172, 1)',
        'total-price-phone': 'rgba(217, 217, 217, 0.7)',
        'transparent': 'transparent',
        'panel-menu': 'rgba(217, 217, 217, 0.6)',
      },
      backgroundImage: {
        'login-signup-background': "url('/src/assets/Images/log-in-background-phone.jpg')"
      },
      
    },

  },
  plugins: [],

}

