/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 80% 50%)',
        secondary: 'hsl(140 60% 45%)',
        accent: 'hsl(40 90% 55%)',
        success: 'hsl(140 60% 45%)',
        error: 'hsl(0 60% 50%)',
        bg: 'hsl(210 30% 98%)',
        surface: 'hsl(0 0% 100%)',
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
      fontSize: {
        'caption': ['0.75rem', { lineHeight: '1.25rem' }],
        'body2': ['0.875rem', { lineHeight: '1.5rem' }],
        'body1': ['1rem', { lineHeight: '1.75rem' }],
        'heading3': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
        'heading2': ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }],
        'heading1': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '600' }],
        'display': ['3rem', { lineHeight: '1', fontWeight: '700' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-in': 'slideIn 0.3s cubic-bezier(0.16,1,0.3,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}