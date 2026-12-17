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
        'wb-panel': '0 1px 2px rgba(18, 22, 28, 0.06), 0 18px 40px -18px rgba(18, 22, 28, 0.16)',
        'wb-btn': 'inset 0 -3px rgba(8, 30, 74, 0.25), 0 10px 24px -10px rgba(16, 72, 170, 0.45)',
        'wb-sm': '0 1px 3px 0 rgba(18, 22, 28, 0.08), 0 1px 2px -1px rgba(18, 22, 28, 0.06)',
      },
    },
  },
  plugins: [],
};
