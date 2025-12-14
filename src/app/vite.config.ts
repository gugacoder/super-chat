import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { writeFileSync } from 'fs'
import { themePlugin } from './vite-plugin-theme'

const BUILD_TIME = new Date().toISOString()

// https://vite.dev/config/
export default defineConfig({
  envDir: '../../', // Usa o .env da raiz do monorepo
  plugins: [
    react(),
    themePlugin(),
    {
      name: 'build-info',
      closeBundle() {
        // Gera build-info.json na pasta dist após o build
        writeFileSync(
          path.resolve(__dirname, 'dist/build-info.json'),
          JSON.stringify({ buildTime: BUILD_TIME })
        )
      }
    }
  ],
  define: {
    __BUILD_TIME__: JSON.stringify(BUILD_TIME),
  },
  server: {
    port: 5000,
    host: '0.0.0.0',
    allowedHosts: ['code.codrstudio.dev'],
    proxy: {
      '/api': {
        target: 'http://localhost:5005',
        changeOrigin: true,
        timeout: 0, // Sem timeout - permite requisições longas para agentes de IA
      }
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
