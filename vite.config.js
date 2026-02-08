import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Remove this line if using Vanilla JS
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(), // Remove this line if using Vanilla JS
    tailwindcss(),
  ],
})