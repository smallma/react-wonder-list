import { createRequire } from 'node:module'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

const require = createRequire(import.meta.url)

export default defineConfig({
  plugins: [react()],
  resolve: { alias: [{ find: /^events$/, replacement: require.resolve('events/') }] },
  build: { outDir: 'build' },
  test: { environment: 'jsdom' }
})
