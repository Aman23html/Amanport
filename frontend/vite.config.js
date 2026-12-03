import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const aboutMeFile = path.resolve(__dirname, 'Aboutme.md')

// Always serve the latest frontend/Aboutme.md without caching
function aboutMePlugin() {
  return {
    name: 'serve-aboutme-md',
    configureServer(server) {
      server.middlewares.use('/Aboutme.md', (_req, res, next) => {
        if (!fs.existsSync(aboutMeFile)) {
          return next()
        }
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        res.end(fs.readFileSync(aboutMeFile, 'utf-8'))
      })
    },
    generateBundle() {
      if (fs.existsSync(aboutMeFile)) {
        this.emitFile({
          type: 'asset',
          fileName: 'Aboutme.md',
          source: fs.readFileSync(aboutMeFile, 'utf-8'),
        })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), aboutMePlugin()],
})
