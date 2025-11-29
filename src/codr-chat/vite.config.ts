import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'CodrChat',
      fileName: 'codr-chat',
      formats: ['es', 'iife']
    },
    rollupOptions: {
      output: {
        // Bundle tudo em um único arquivo
        inlineDynamicImports: true
      }
    },
    minify: 'esbuild',
    sourcemap: true
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  }
})
