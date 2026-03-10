import { defineConfig } from 'vite'

import react from '@vitejs/plugin-react-swc'

import tailwindcss from '@tailwindcss/vite'

export default defineConfig({

base: '/sacred-grove/',

plugins: [

react(),

tailwindcss(),
],

})