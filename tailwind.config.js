/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#6D0E26',
          dark: '#53091C',
          light: '#8A2A42',
          50: '#F9EFF2',
          100: '#F2D9E0',
          200: '#E0A8BC',
        },
        gold: {
          DEFAULT: '#F3B700',
          dark: '#DCA500',
          light: '#FBE09A',
        },
        surface: '#F8F9FA',
        line: '#E5E7EB',
        ink: '#1F2430',
        muted: '#6B7280',
      },
      fontFamily: {
        cairo: ['Cairo', 'Segoe UI', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(109,14,38,0.04), 0 8px 24px rgba(109,14,38,0.06)',
        lift: '0 2px 6px rgba(109,14,38,0.08), 0 16px 40px rgba(109,14,38,0.12)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.3s ease-out both',
      },
    },
  },
  plugins: [],
};
