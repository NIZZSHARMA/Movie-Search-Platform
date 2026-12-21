import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'TMDB_')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:5053',
        },
        '/tmdb': {
          target: 'https://api.themoviedb.org',
          changeOrigin: true,
          rewrite: (path) => {
            const url = new URL(
              path.replace(/^\/tmdb/, ''),
              'https://api.themoviedb.org'
            )

            url.searchParams.set('api_key', env.TMDB_API_KEY)

            return url.pathname + url.search
          },
        },
      },
    },
  }
})