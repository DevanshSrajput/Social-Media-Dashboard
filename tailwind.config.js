export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0D1117',
          surface: '#161B22',
          card: '#1C2128',
          border: '#30363D',
          textPrimary: '#E6EDF3',
          textSecondary: '#8B949E',
        },
        light: {
          bg: '#F6F8FA',
          surface: '#FFFFFF',
          card: '#FFFFFF',
          border: '#D0D7DE',
          textPrimary: '#1F2328',
          textSecondary: '#57606A',
        },
        brand: {
          twitter: '#1DA1F2',
          instagram: '#E1306C',
          linkedin: '#0077B5',
          overview: '#6366F1',
        },
        delta: {
          positive: '#3FB950',
          negative: '#F85149',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
