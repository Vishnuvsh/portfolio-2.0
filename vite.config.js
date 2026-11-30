import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' || process.env.GITHUB_PAGES === 'true' ? '/portfolio-2.0/' : '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'motion-vendor',
              test: /node_modules[\\/]framer-motion/,
              priority: 3,
            },
            {
              name: 'gsap-vendor',
              test: /node_modules[\\/](gsap|@gsap)/,
              priority: 3,
            },
            {
              name: 'lenis-vendor',
              test: /node_modules[\\/]lenis/,
              priority: 2,
            },
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)/,
              priority: 2,
            },
            {
              name: 'icons-vendor',
              test: /node_modules[\\/]lucide-react/,
              priority: 2,
            },
          ],
        },
      },
    },
  },
})
