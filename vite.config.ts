import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const api = 'http://localhost:3001'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: { '/api': api, '/ads.txt': api, '/robots.txt': api, '/sitemap.xml': api, '/rss.xml': api, '/uploads': api },
  },
})
