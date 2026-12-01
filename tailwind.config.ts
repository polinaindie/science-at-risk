import type { Config } from 'tailwindcss';

/**
 * Tailwind v4 primarily uses CSS `@theme` in `src/styles/globals.css`.
 * The type scale is NOT defined here: design/typography.json is the one source (npm run type); this file only names the families.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './.storybook/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Noto Serif"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        ukraine: ['"e-Ukraine"', 'sans-serif'],
      },
      colors: {
        brand: {
          black: '#000000',
          white: '#ffffff',
          muted: '#4d4d4d',
          'accent-blue': '#b5c6cd',
          'accent-yellow': '#f0eebe',
        },
      },
      screens: {
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
    },
  },
};

export default config;
