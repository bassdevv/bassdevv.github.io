import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // sitio de usuario: bassdevv.github.io
  server: {
    host: true, // escuchar en 0.0.0.0 dentro del contenedor
    port: 5173,
    watch: { usePolling: true }, // hot reload fiable con volúmenes en Windows
  },
  preview: { host: true, port: 4173 },
})
