import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from "url"
import tsconfigPaths from 'vite-tsconfig-paths'; // This does not work, I'm manually aliasing them

import tailwind from "tailwindcss"
import autoprefixer from "autoprefixer"

// https://vitejs.dev/config/
export default defineConfig({
  css: {
    postcss: {
      plugins: [tailwind(), autoprefixer()],
    },
  },
  plugins: [vue(), tsconfigPaths()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./@', import.meta.url)),
      'clink/shared': fileURLToPath(new URL('../shared', import.meta.url))
    },
  },
})
