import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      '@vapi-ai/web': '/node_modules/@vapi-ai/web/dist/vapi.js',
    },
  },
})