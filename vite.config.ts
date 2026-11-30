import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Relative base so the build works on GitHub Pages under /<repo>/.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'icon.svg'],
      manifest: {
        name: 'Fantasy Asesor',
        short_name: 'Fantasy',
        description: 'Informe diario y estadísticas de mi equipo de LaLiga Fantasy',
        lang: 'es',
        // Explicit paths so this app only claims /Fantasy-league/ and other apps on pedromasb.github.io can install.
        id: '/Fantasy-league/',
        start_url: '/Fantasy-league/',
        scope: '/Fantasy-league/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f6f3ee',
        theme_color: '#f6f3ee',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        // Daily data must be fresh when online, cached for offline use.
        runtimeCaching: [{ urlPattern: /\/data\/.*\.json$/, handler: 'NetworkFirst', options: { cacheName: 'data' } }],
      },
    }),
  ],
})
