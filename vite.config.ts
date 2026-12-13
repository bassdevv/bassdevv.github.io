import { copyFile, mkdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { SECTIONS } from './src/config/sections.ts'

function sectionPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'section-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const index = join(outDir, 'index.html')
      for (const { slug } of SECTIONS) {
        const dir = join(outDir, slug)
        await mkdir(dir, { recursive: true })
        await copyFile(index, join(dir, 'index.html'))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), sectionPages()],
  base: '/',
})
