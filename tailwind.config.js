/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wb: {
          canvas: '#DAE5EA',
          bench: '#F0F5F7',
          line: '#C3D2D9',
          ink: '#12161C',
          'ink-2': '#2E3744',
          'ink-3': '#526070',
          grid: '#C5D5DD',
          axis: '#1048AA',
          orange: '#1048AA',
          'orange-hover': '#0C398A',
          blue: '#1048AA',
          dark: '#12161C',
          code: '#030617',
          green: '#177A3C',
        },
        circuitron: {
          blue: '#1048AA',
          'blue-hover': '#0C398A',
          bg: '#DAE5EA',
          surface: '#FFFFFF',
          text: '#12161C',
        },
      },
      fontFamily: {
        ui: ['"Figtree"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Figtree"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        brand: ['"Unbounded"', '"Figtree"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Unbounded"', '"Figtree"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        key: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'wb-panel': '0 24px 52px -22px rgba(16, 72, 170, 0.11)',
        'wb-btn': '0 12px 26px -12px rgba(16, 72, 170, 0.42)',
        'wb-sm': '0 10px 24px -12px rgba(16, 72, 170, 0.12)',
      },
    },
  },
  plugins: [],
};
