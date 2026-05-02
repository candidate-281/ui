import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path';


export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        addCase: resolve(__dirname, 'add-case.html'),
        updateCase: resolve(__dirname, 'update-case.html')
      },
    },
  },
});