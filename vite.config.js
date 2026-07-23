import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The reader and writer both proxy /api to the shared Express server, so the
// three apps run together with no CORS configuration.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': { target: 'http://localhost:4000', changeOrigin: true }
    }
  }
});
