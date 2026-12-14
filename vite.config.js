import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// La web se sirve en la raíz de shopgolf.eu con direcciones limpias (/producto/…, /seccion/…)
export default defineConfig({
  plugins: [react()],
  base: '/',
})
