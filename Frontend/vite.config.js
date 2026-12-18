import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During development every request to /api is forwarded to the Express server.
// This means no CORS problems and no need to type the full backend URL.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true
      }
    }
  }
});
