/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          hover: '#4338CA',
          light: '#EEF2FF',
          dark: '#3730A3',
        },
        secondary: {
          DEFAULT: '#8B85E9',
          light: '#E0E7FF',
        },
        tymly: {
          bg: '#F8F9FC',
          card: '#FFFFFF',
          text: '#20243A',
          muted: '#777D91',
          border: '#EAECF2',
          success: '#16A36A',
          warning: '#E9A23B',
          danger: '#E05260',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.02)',
        'card': '0 4px 20px -2px rgba(16, 24, 40, 0.06), 0 2px 6px -2px rgba(16, 24, 40, 0.04)',
        'elevated': '0 12px 32px -4px rgba(16, 24, 40, 0.1), 0 4px 12px -2px rgba(16, 24, 40, 0.05)',
      }
    },
  },
  plugins: [],
}
