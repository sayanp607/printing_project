import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
  server: {
    host: true,       // 👈 allows access via local IP
    port: 5173,       // 👈 optional: customize port if needed
  },
});
