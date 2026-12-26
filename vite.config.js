import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react'; import mdx from '@mdx-js/rollup'; import gfm from 'remark-gfm';
export default defineConfig({ plugins: [{ enforce: 'pre', ...mdx({ remarkPlugins: [gfm], providerImportSource: '/src/components/mdx.jsx' }) }, react()], server: { port: 5190 }, build: { chunkSizeWarningLimit: 900 } });
