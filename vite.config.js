import { defineConfig } from 'vite'

export default defineConfig({
  root: 'html',
  base: '/',
  server: {
    open: '/index.html',
    port: 3000,
  },
  build: {
    outDir: 'assets/',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        common: './src/js/common.js',
        style: './src/scss/style.scss',
        top: './src/scss/top.scss',
      },
      output: {
        entryFileNames: 'js/[name].js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name.endsWith('.css')) {
            return 'css/[name].[ext]'
          }
          return '[name].[ext]'
        }
      },
    },
    cssCodeSplit: false,
  }
})