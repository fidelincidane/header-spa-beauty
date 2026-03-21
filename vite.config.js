import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3000,
    open: true
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler', // Usa la nueva API de Sass
        silenceDeprecations: ['legacy-js-api']
      }
    }
  },
  base: "/header-spa-beauty/",
});

