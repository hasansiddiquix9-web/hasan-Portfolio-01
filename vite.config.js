import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite configuration
// We add two plugins:
//   1. react()       - lets Vite understand React/JSX code
//   2. tailwindcss() - lets Vite process Tailwind CSS (v4)
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
