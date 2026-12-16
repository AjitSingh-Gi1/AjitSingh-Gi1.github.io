import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// AjitSingh-Gi1.github.io is served from the domain root, so base stays '/'
export default defineConfig({
  plugins: [react()],
  base: '/',
})
