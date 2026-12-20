import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Duas páginas: o site (index.html) e a edição da ementa (admin/index.html → /admin/).
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        admin: resolve(import.meta.dirname, 'admin/index.html'),
      },
    },
  },
  server: {
    // Em "npm run dev", a API vem do "wrangler dev" (npm run worker) se estiver a correr.
    proxy: { '/api': 'http://localhost:8787' },
  },
})
