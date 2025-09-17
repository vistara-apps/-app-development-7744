/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 30% 98%)',
        error: 'hsl(0 60% 50%)',
        accent: 'hsl(40 90% 55%)',
        primary: 'hsl(210 80% 50%)',
        success: 'hsl(140 60% 45%)',
        surface: 'hsl(0 0% 100%)',
        secondary: 'hsl(140 60% 45%)',
        'neutral-100': 'hsl(210 30% 95%)',
        'neutral-500': 'hsl(210 20% 40%)',
        'neutral-900': 'hsl(210 20% 10%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'sm': '0 2px 8px hsla(210, 20%, 10%, 0.08)',
        'md': '0 8px 24px hsla(210, 20%, 10%, 0.12)',
        'lg': '0 16px 32px hsla(210, 20%, 10%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.16,1,0.3,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}