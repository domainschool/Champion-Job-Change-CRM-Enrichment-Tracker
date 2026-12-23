import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path is '/' for local MVP testing.
// Before deploying to GitHub Pages, update base to '/YOUR-REPOSITORY-NAME/'.
export default defineConfig({
  base: '/Champion-Job-Change-CRM-Enrichment-Tracker/',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});

