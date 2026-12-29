import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const core = (file: string) => path.resolve(__dirname, '../Synolic.Core/lib', file)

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
    dedupe: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
    alias: {
      '@': path.resolve(__dirname, './src'),
      'synolic.core/typography.css': core('10-clients/web-app/src/styles/typography.css'),
      'synolic.core/blueprints': core('blueprints.ts'),
      'synolic.core/theme': core('theme.ts'),
      'synolic.core/footer': core('footer.ts')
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
