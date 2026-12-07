import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  // Safety net: VITE_* variables end up in public JS. Refuse to run if anyone
  // tries to expose a Sanity token (or any secret-looking variable) that way.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const leaked = Object.keys(env).filter((k) => /TOKEN|SECRET|PASSWORD|PRIVATE/i.test(k))
  if (leaked.length) {
    throw new Error(
      `Refusing to build: ${leaked.join(', ')} would be exposed in browser code. ` +
        'Remove it from your .env files. The public site reads published content without a token.',
    )
  }

  return {
    plugins: [react(), tailwindcss()],
    server: { port: 5173, strictPort: true },
  }
})
