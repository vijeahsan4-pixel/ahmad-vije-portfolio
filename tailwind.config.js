/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#121212',
        surface: '#1B1B1B',
        orange: '#FD6F00',
        orangeHover: '#E46000',
        textPrimary: '#DFDFDF',
        textSecondary: '#959595',
        textMuted: '#707070',
      },
      fontFamily: {
        sans: ['"Lato"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
