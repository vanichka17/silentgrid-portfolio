import { defineConfig } from 'astro/config';

// build.format 'file' keeps /work.html, so existing links (work.html, ./#contact) stay valid
export default defineConfig({
  build: { format: 'file' },
});
