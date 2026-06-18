import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Exclure les gros fichiers et assets du watcher pour éviter EBUSY
      ignored: ['**/*.csv', '**/*.db', '**/*.duckdb', '**/*.svg', '**/public/brands/**', '**/node_modules/**'],
    },
  },
})

