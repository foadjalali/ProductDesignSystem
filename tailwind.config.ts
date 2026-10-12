import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { brand: '#365BE9', ink: '#10172b', mist: '#eef2ff' },
      fontFamily: { sans: ['var(--font-vazirmatn)', 'Tahoma', 'sans-serif'] },
    },
  },
  plugins: [],
} satisfies Config;
