import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base: './' — чтобы собранный сайт открывался и с GitHub Pages, и из любой папки
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // собираем в docs/ — GitHub Pages показывает сайт прямо из этой папки
  build: { outDir: 'docs', emptyOutDir: true },
})
