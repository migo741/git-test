import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import path from 'node:path'

const pathResolve = (dir: string): string => {
  return resolve(__dirname, '.', dir)
}

const alias: Record<string, string> = {
  '/@': pathResolve('src'),
  '@fs/lib': `${path.resolve(__dirname, 'src/lib/index.ts')}`,
}

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias,
  },
  root: './src/test',
  server: {
    port: 3001
  }
})