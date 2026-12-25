import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['src/**/*.test.{js,jsx}'],
    exclude: ['backend/**', 'node_modules/**', 'dist/**'],
  },
})