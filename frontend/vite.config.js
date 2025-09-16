

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Use the official React plugin. daisyui is a Tailwind CSS plugin and
  // should be configured in `tailwind.config.js` (already set there), so
  // it must NOT be referenced directly as a Vite plugin.
  plugins: [react()],
});
