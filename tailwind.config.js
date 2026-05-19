/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nerva: {
          navy: "#0A1628",
          blue: "#1A3A6E",
          royal: "#1E5FBB",
          teal: "#0ABFBC",
          cyan: "#00D4D8",
          light: "#E8F4FD",
          white: "#FFFFFF",
          gray: "#F4F7FB",
          darkgray: "#8A9BB0",
          red: "#FF4757",
          yellow: "#FFB800",
          green: "#2ED573",
          orange: "#FF6B35",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'nerva': '0 4px 24px rgba(30, 95, 187, 0.12)',
        'nerva-lg': '0 8px 40px rgba(30, 95, 187, 0.18)',
      },
      borderRadius: {
        'nerva': '16px',
        'nerva-sm': '10px',
      }
    },
  },
  plugins: [],
}
