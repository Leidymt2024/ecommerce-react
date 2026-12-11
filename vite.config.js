import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para que funcione en GitHub Pages dentro de /tienda-canaria/
// outDir 'docs' para publicar Pages desde la carpeta /docs
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'docs' }
})
