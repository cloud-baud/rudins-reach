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
    open: false
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@synolic/base-shell': path.resolve(__dirname, '../Synolic.Core/packages/base-shell/src/BaseShell.jsx')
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
