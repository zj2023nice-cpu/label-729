import { defineConfig } from 'vitest/config'

export default defineConfig({
  define: {
    __vite_ssr_exportName__: '(name) => name',
    __vite_ssr_import__: '(path) => import(path)',
    __vite_ssr_dynamic_import__: '(path) => import(path)',
    __vite_ssr_exports__: '{}',
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.{test,spec}.{js,jsx}'],
    exclude: ['node_modules', 'dist'],
  },
})
