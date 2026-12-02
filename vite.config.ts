/// <reference types="vitest/config" />
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const root = import.meta.dirname

/**
 * A rota /design-system tem o mesmo nome da pasta design-system/ na raiz. No `npm run dev`, o Vite
 * entregava o design-system/index.ts (código cru) em vez da página. Quando quem pede é o navegador
 * (Accept: text/html), a rota passa a receber o index.html, como no build.
 */
function designSystemRoute(): Plugin {
  return {
    name: 'mr:design-system-route',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const pathname = req.url?.split('?')[0]
        const wantsPage = req.headers.accept?.includes('text/html') ?? false
        if (wantsPage && (pathname === '/design-system' || pathname === '/design-system/')) {
          req.url = '/index.html'
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [designSystemRoute(), react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@ds$/, replacement: path.resolve(root, './design-system/index.ts') },
      { find: /^@ds\//, replacement: `${path.resolve(root, './design-system')}/` },
      { find: /^@\//, replacement: `${path.resolve(root, './src')}/` },
    ],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'design-system/**/*.test.{ts,tsx}'],
  },
})
