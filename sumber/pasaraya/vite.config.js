import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base relatif: aplikasi bisa dipasang di folder mana pun (di website Olpivandrey: /template/pasaraya/)
export default defineConfig({ base: './', plugins: [react()] })
