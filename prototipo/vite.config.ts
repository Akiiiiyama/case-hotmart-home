import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Duas páginas: a apresentação do case (raiz) e o protótipo navegável (/prototipo/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        apresentacao: fileURLToPath(new URL('./index.html', import.meta.url)),
        prototipo: fileURLToPath(new URL('./prototipo/index.html', import.meta.url)),
      },
    },
  },
})
