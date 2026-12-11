import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves this project from /roamly; Cloudflare Pages serves it at the domain root.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/roamly/' : '/',
  plugins: [react(), tailwindcss()],
})
