import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#07040c',
        ink: '#f6ecff',
        surface: '#130a20',
        raised: '#22123a',
        line: '#3d2266',
        pink: { DEFAULT: '#ff4fa3', soft: '#ff8cc6', deep: '#ffb3da' },
        violet: { DEFAULT: '#a855f7', deep: '#6d28d9' },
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
