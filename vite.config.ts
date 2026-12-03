import { defineConfig } from 'vite'
import type { Plugin, ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import { listLocalPhotos } from './local-assets.mjs'

function redirectPrivacyDirectory(server: Pick<ViteDevServer, 'middlewares'>) {
  server.middlewares.use((request, response, next) => {
    const url = 'url' in request && typeof request.url === 'string' ? request.url : ''
    if (url !== '/privacy' && !url.startsWith('/privacy?')) return next()
    response.writeHead(308, { Location: `/privacy/${url.slice('/privacy'.length)}` }).end()
  })
}

const privacyDirectory: Plugin = {
  name: 'privacy-directory',
  configureServer: redirectPrivacyDirectory,
  configurePreviewServer: redirectPrivacyDirectory,
}

export default defineConfig(({ command, isPreview }) => ({
  base: './',
  appType: 'mpa',
  plugins: [react(), privacyDirectory],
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
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: { portfolio: 'index.html', privacy: 'privacy/index.html' },
      output: {
        assetFileNames: (asset) => asset.originalFileNames.includes('assets/brand/hero.webp')
          ? 'assets/hero.webp'
          : 'assets/[name]-[hash][extname]',
      },
    },
  },
}))
