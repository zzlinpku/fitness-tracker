import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages: https://zzlinpku.github.io/fitness-tracker/
  base: '/fitness-tracker/',
})
