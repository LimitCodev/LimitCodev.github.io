import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { buildPages, homeLinks } from './paginas'
import { projects } from './src/data/projects'

// AAAA-MM-DD en hora de Lima: en UTC, de noche ya es mañana
const buildDate = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Lima' })

// https://vitejs.dev/config/
export default defineConfig({
  // Para repositorios tipo <usuario>.github.io la base debe ser '/'
  base: '/',
  // Fecha del build para «Última actualización» (antes se cambiaba a mano en 7 idiomas).
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'paginas-de-proyectos',
      apply: 'build',
      transformIndexHtml: (html) => html.replace('<!--proyectos-->', homeLinks(projects)),
      generateBundle() {
        for (const file of buildPages(projects, buildDate)) this.emitFile({ type: 'asset', ...file })
      },
    },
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
