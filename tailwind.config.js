/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  safelist: [
    // Dynamic color classes used in components
    'text-blue-600', 'text-green-600', 'text-purple-600', 'text-yellow-600', 'text-red-600', 'text-gray-600', 'text-emerald-600', 'text-indigo-600',
    'bg-blue-100', 'bg-green-100', 'bg-purple-100', 'bg-yellow-100', 'bg-red-100', 'bg-gray-100', 'bg-emerald-100', 'bg-indigo-100',
    'bg-blue-200', 'bg-green-200', 'bg-purple-200', 'bg-yellow-200', 'bg-red-200', 'bg-gray-200', 'bg-emerald-200', 'bg-indigo-200',
    'hover:bg-blue-200', 'hover:bg-green-200', 'hover:bg-purple-200', 'hover:bg-yellow-200', 'hover:bg-red-200', 'hover:bg-gray-200',
    'group-hover:bg-blue-200', 'group-hover:bg-green-200', 'group-hover:bg-purple-200', 'group-hover:bg-yellow-200',
    // Additional utility classes
    'from-blue-600', 'to-purple-600', 'via-purple-600', 'to-indigo-800', 'from-blue-400', 'to-purple-500',
    'border-blue-200', 'border-t-blue-600', 'bg-blue-50', 'text-blue-100', 'text-blue-800',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out',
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
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
