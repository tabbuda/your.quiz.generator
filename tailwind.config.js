/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        urdu: ['"Jameel Noori Nastaliq"', '"Noto Nastaliq Urdu"', 'serif'],
        eng: ['"Poppins"', 'sans-serif'],
        hindi: ['"Poppins"', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#2563EB',    // Bright Blue
          cyan: '#06B6D4',    // Cyan for gradient
          yellow: '#FFD700',  // The specific Yellow/Gold
          black: '#000000',   // Pure Black
          white: '#FFFFFF',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}