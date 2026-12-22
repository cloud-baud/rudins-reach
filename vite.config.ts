import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  appType: 'spa',
  server: {
    port: 1105,
    strictPort: true,
    host: true,
    open: false,
    fs: {
      allow: [__dirname, path.resolve(__dirname, '../Synolic.Core')]
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@synolic/base-shell': path.resolve(__dirname, '../Synolic.Core/packages/base-shell/src/BaseShell.jsx'),
      'synolic.core/blueprints': path.resolve(__dirname, '../Synolic.Core/lib/blueprints.ts'),
      'synolic.core/shell': path.resolve(__dirname, '../Synolic.Core/lib/shell.ts')
    }
  },
  build: {
    rollupOptions: {
      input: path.resolve(__dirname, 'index.html')
    }
  },
  optimizeDeps: {
    entries: ['index.html']
  }
})
