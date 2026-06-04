import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { intlayer } from 'vite-intlayer'

// https://vite.dev/config/
export default defineConfig({
  base: '/bjithe-website/',
  plugins: [
    react(),
    intlayer()
  ],
})


