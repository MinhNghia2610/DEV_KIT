/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // Tailwind v4 ships its own PostCSS plugin and handles vendor prefixes,
    // so `autoprefixer` and `tailwind.config.ts` are no longer needed.
    "@tailwindcss/postcss": {},
  },
};

export default config;
