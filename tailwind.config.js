/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(240, 20%, 8%)',
        'accent': 'hsl(340, 80%, 70%)',
        'primary': 'hsl(220, 80%, 60%)',
        'surface': 'hsl(240, 15%, 12%)',
        'secondary': 'hsl(45, 95%, 65%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(220, 5%, 70%)',
      },
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'sm': '0 1px 3px rgba(0,0,0,0.1)',
        'md': '0 4px 6px rgba(0,0,0,0.1)',
        'lg': '0 10px 15px rgba(0,0,0,0.1)',
        'card': '0 8px 24px hsla(220, 80%, 60%, 0.2)',
      },
    },
  },
  plugins: [],
}