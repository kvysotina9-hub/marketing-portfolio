import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { listLocalPhotos } from './local-assets.mjs'

export default defineConfig(({ command, isPreview }) => ({
  base: './',
  appType: 'mpa',
  publicDir: false,
  plugins: [react()],
  define: { __LOCAL_PHOTOS__: JSON.stringify(command === 'serve' && !isPreview ? listLocalPhotos() : []) },
  server: {
    fs: {
      deny: [
        '.env', '.env.*', '*.{crt,pem}', '**/.git/**',
        '**/bar-main-original.png', '**/assets/bar/{1,4}.webp',
        '**/assets/{bot,reference}/**',
        '**/v3-references/**', '**/{yogurt-main-v2,radio-main-v2}.png',
      ],
    },
  },
  build: { assetsInlineLimit: 0 },
}))
