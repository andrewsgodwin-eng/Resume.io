/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#121210',
        charcoal: {
          DEFAULT: '#242320',
          muted: '#3D3B36',
        },
        stone: {
          warm: '#6E6A61',
          deep: '#57534A',
        },
        alabaster: '#F3F1EC',
        ivory: '#FAF9F6',
        sand: {
          DEFAULT: '#DFDBD2',
          strong: '#C9C3B7',
        },
        moss: {
          DEFAULT: '#4A5D46',
          hover: '#3B4B38',
          tint: '#EDF1EB',
          border: '#C6D1C2',
        },
        espresso: {
          DEFAULT: '#6B4F3B',
          hover: '#563F2E',
          tint: '#F4EFEA',
          border: '#DECFC2',
        },
        ochre: {
          DEFAULT: '#8C6229',
          tint: '#FBF5EA',
          border: '#E6D4B5',
        },
        terracotta: {
          DEFAULT: '#9E3F35',
          tint: '#FAEEEC',
        },
      },
      screens: {
        'print': { 'raw': 'print' },
      }
    },
  },
  plugins: [],
}
