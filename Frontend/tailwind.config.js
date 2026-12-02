/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        brand: {
          purple: '#5B3DF5',
          'purple-hover': '#4C2EE5',
          'purple-soft': '#EFEBFD',
          dark: '#14141B',
          'dark-surface': '#1E1E27',
          'footer-bg': '#121217',
          page: '#F9F9FC',
        },
      },
    },
  },
  plugins: [],
}
