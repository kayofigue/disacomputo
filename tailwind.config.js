/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './App.tsx',
    './main.tsx',
    './ThemeContext.tsx',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00d2ff',
        'primary-dark': '#0284c7',
        secondary: '#a855f7',
        'accent-cyan': '#00f2fe',
        'accent-blue': '#2563eb',
        'accent-purple': '#8b5cf6',
        'background-dark': '#040714',
        'surface-dark': '#0a1124',
        'surface-border': 'rgba(255, 255, 255, 0.1)',
        'space-black': '#030712',
        titanium: '#0f172a',
        'titanium-light': '#1e293b',
        chrome: '#e2e8f0',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
