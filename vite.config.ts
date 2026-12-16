// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import viteCompression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteCompression({
      algorithm: 'gzip',
      threshold: 1024,
      ext: '.gz',
    }),
    viteCompression({
      algorithm: 'brotliCompress',
      threshold: 1024,
      ext: '.br',
    }),
  ],
  build: {
    assetsInlineLimit: 15360,
    cssCodeSplit: true,
    target: 'esnext',
    chunkSizeWarningLimit: 500,

    // ✅ FIX 1: Let Vite inject <link rel="modulepreload"> ONLY for core entry dependencies
    // so index.js and vendor-core download in parallel instead of chaining sequentially,
    // while keeping heavy lazy chunks (calendar, carousel) out of initial preload.
    modulePreload: {
      polyfill: false,
      resolveDependencies: (_filename, deps) => {
        return deps.filter(
          (dep) =>
            !dep.includes('vendor-calendar') &&
            !dep.includes('vendor-carousel') &&
            !dep.includes('CalendarComponent')
        );
      },
    },

    rollupOptions: {
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',

        manualChunks(id) {
          if (id.includes('node_modules')) {
            // 1. Framework Core Essentials
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/react-router/') ||
              id.includes('node_modules/react-router-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-core';
            }

            // 2. Heavy Animation Engines
            if (id.includes('gsap')) return 'vendor-gsap';
            if (id.includes('framer-motion')) return 'vendor-motion';

            // 3. Isolated Heavy Components (Loaded on demand)
            if (
              id.includes('react-big-calendar') ||
              id.includes('moment') ||
              id.includes('date-fns')
            ) {
              return 'vendor-calendar';
            }
            if (id.includes('react-slick') || id.includes('slick-carousel')) {
              return 'vendor-carousel';
            }
            if (id.includes('react-helmet-async')) return 'vendor-helmet';

            // 4. Icons
            if (
              id.includes('react-icons') ||
              id.includes('@radix-ui') ||
              id.includes('lucide-react')
            ) {
              return 'vendor-ui-icons';
            }

            // ✅ FIX 2: Group remaining small utilities together instead of
            // creating dozens of tiny 1-4 KiB vendor-pkg-* chunks
            return 'vendor-shared';
          }
        },
      },
    },
  },
})

