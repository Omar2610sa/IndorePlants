/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.{html,js}"],

  theme: {
    screens: {
      sm: '340px',
      md: '540px',
      lg: '768px',
      xl: '1180px',
    },

    container: {
      center: true,
      padding: {
        DEFAULT: '12px',
        md: '32px',
      },
    },

    fontFamily: {
      lobster: ['Lobster', 'cursive'],
      jost: ['Jost', 'sans-serif'],
    },

    extend: {
      animation: {
        movingY: 'move 3s linear infinite',
        rotating: 'rotate 15s linear infinite',
        scaling: 'scale 3s linear infinite',
      },

      keyframes: {
        move: {
          '50%': { transform: 'translateY(-1rem)' },
        },

        rotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },

        scale: {
          '0%': { transform: 'scale(0.8)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(0.8)' },
        },
      },
    },
  },

  plugins: [],
};
