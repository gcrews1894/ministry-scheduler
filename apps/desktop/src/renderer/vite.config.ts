import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@renderer': resolve(__dirname, './src'),
    }
  },

  css: {
    postcss: resolve(__dirname, '../../postcss.config.js'),
  },

  build: {
    outDir: '../../dist/renderer',
    emptyOutDir: true,
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: true,
    rollupOptions: {
      external: ['electron']
    }
  },

  server: {
    port: 5173,
    strictPort: true
  },

  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '0.1.0'),
    __IS_DEV__: JSON.stringify(process.env.NODE_ENV === 'development')
  }
})