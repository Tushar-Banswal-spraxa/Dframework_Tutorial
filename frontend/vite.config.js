import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'

// Vite configuration for React application with Dframework-UI
export default defineConfig({
  plugins: [
    react(),
    
    // Legacy plugin for backward compatibility with older browsers
    legacy({
      modernTargets: "since 2023-01-01, not dead",
      modernPolyfills: false,
      renderLegacyChunks: false
    })
  ],
  server: {
    port: 3000,
    
    // Proxy configuration to forward API requests to backend server
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false
      },
      
      headers: {
        // Set origin header for proper CORS handling
        Origin: 'https://localhost:3000'
      },
    }
  }
})