export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        panel: '#18181B',
        violet: { DEFAULT: '#8B5CF6', soft: '#C4B5FD' },
        ink: '#FAFAFA',
        soft: '#A1A1AA',
        line: '#31263F',
      },
      fontFamily: {
        head: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
