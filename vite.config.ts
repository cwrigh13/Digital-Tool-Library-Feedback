import { defineConfig } from 'vite';

// Static page: Vite is used only as a local development server and to
// produce an optional bundled copy in dist/. GitHub Pages serves index.html
// from the main branch as it is.
export default defineConfig({
  base: './',
});
