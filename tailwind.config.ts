import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fff5f9',
        ink: '#4a1d3a',
        surface: '#ffffff',
        raised: '#ffe8f1',
        line: '#f8c8da',
        pink: { DEFAULT: '#d61f69', soft: '#f472a6', deep: '#9c1048' },
      },
      fontFamily: {
        sans: ['"Nunito Variable"', 'ui-rounded', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
