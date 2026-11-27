import { whop } from '@whop/cli/vite'
import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

const isRender = process.env.RENDER === 'true'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  preview: {
    allowedHosts: ['web3-opportunity-hub.onrender.com'],
  },
  plugins: [
    ...(isRender ? [] : [whop({ disableTanstackDevtools: true })]),
    devtools(),
    ...(isRender ? [] : [cloudflare({ viteEnvironment: { name: 'ssr' } })]),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
