import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      '6dbc1baf-a7c1-4188-ad7f-412f132dfaf6--5173.southcentralus.adcproxy.io',
    ],
  },
})
