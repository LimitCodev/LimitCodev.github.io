import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Para repositorios tipo <usuario>.github.io la base debe ser '/'
  base: '/',
  // Fecha del build para «Última actualización» (antes se cambiaba a mano en 7 idiomas).
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias para simplificar rutas
      '@': path.resolve(__dirname, './src'),
      // Alias necesario para que las imágenes de Figma carguen correctamente
      'figma:asset': path.resolve(__dirname, './src/assets'),
    },
  },
})
