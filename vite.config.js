import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/tax-audit-ai-assistant/',
  server: {
    port: 3000
  }
})
