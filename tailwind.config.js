/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          dark: '#061A2B',
          secondary: '#09263D',
          card: '#0D3454',
          border: '#1E4970',
        },
        ieee: {
          blue: '#00629B',
          bright: '#00AEEF',
          light: '#39BDF8',
          glow: 'rgba(0, 174, 239, 0.25)',
        },
        slate: {
          offwhite: '#F5F8FA',
          muted: '#AAB8C5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(0, 174, 239, 0.2)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 174, 239, 0.6)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'tech-pattern': 'linear-gradient(to right, rgba(0, 174, 239, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 174, 239, 0.05) 1px, transparent 1px)',
      }
    },
  },
  plugins: [],
}
