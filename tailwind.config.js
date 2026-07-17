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
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 4px currentColor' },
          '50%': { opacity: '0.5', boxShadow: '0 0 8px currentColor' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.4s ease-out both',
        'fade-in': 'fadeIn 0.3s ease-out both',
        'slide-in': 'slideIn 0.3s ease-out both',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      boxShadow: {
        'glow-twitter': '0 0 20px rgba(29, 161, 242, 0.15)',
        'glow-instagram': '0 0 20px rgba(225, 48, 108, 0.15)',
        'glow-linkedin': '0 0 20px rgba(0, 119, 181, 0.15)',
        'glow-overview': '0 0 20px rgba(99, 102, 241, 0.15)',
      },
    },
  },
  plugins: [],
}
