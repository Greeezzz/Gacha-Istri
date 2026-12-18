import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves under /Gacha-Istri/, Vercel serves from the root (it sets VERCEL=1 at build time).
  base: process.env.VERCEL ? '/' : '/Gacha-Istri/',
  plugins: [react()],
})
