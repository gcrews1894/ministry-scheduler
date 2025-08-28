import { resolve } from 'node:path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'dist/main',
      lib: {
        entry: 'src/main/main.ts',
        formats: ['cjs']
      },
      rollupOptions: {
        external: ['electron', '@electron-toolkit/utils', 'keytar', '@ministry-scheduler/core', '@ministry-scheduler/pco-sdk']
      },
      minify: process.env.NODE_ENV === 'production'
    }
  },
  
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'dist/preload',
      lib: {
        entry: 'src/preload/preload.ts',
        formats: ['cjs']
      },
      rollupOptions: {
        external: ['electron']
      },
      minify: process.env.NODE_ENV === 'production'
    }
  },
  
  renderer: {
    root: 'src/renderer',
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src'),
        '@': resolve('src/renderer/src')
      }
    },
    plugins: [react()],
    css: {
      postcss: resolve(__dirname, 'postcss.config.js')
    },
    build: {
      outDir: '../../dist/renderer',
      emptyOutDir: true,
      target: 'esnext',
      minify: process.env.NODE_ENV === 'production' ? 'esbuild' : false,
      sourcemap: process.env.NODE_ENV === 'development',
      rollupOptions: {
        external: ['electron']
      }
    },
    server: {
      port: 5173
    },
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '0.1.0'),
      __IS_DEV__: JSON.stringify(process.env.NODE_ENV === 'development')
    }
  }
})