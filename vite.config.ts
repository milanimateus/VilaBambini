import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Subcaminho do GitHub Pages (voltar para '/' caso conecte domínio próprio)
  base: '/VilaBambini/',
  plugins: [react(), tailwindcss()],
})
