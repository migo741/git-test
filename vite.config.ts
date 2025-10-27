import { defineConfig } from 'vitest/config'
//import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import path from 'node:path'


// 路径查找
const pathResolve = (dir: string): string => {
  return resolve(__dirname, '.', dir)
}

// 设置别名
const alias: Record<string, string> = {
  '/@': pathResolve('src'),
  '@fs/lib': `${path.resolve(__dirname, 'src/lib/index.ts')}`,
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias,
  },
  test: {
    environment: 'jsdom',
  },
})