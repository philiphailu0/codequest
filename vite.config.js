import { defineConfig, loadEnv } from 'vite';
import { handleApi } from './server/api.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (!process.env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_ID) process.env.GOOGLE_CLIENT_ID = env.GOOGLE_CLIENT_ID;
  return {
    plugins: [{ name: 'codequest-api', configureServer(server) { server.middlewares.use((req, res, next) => { if (req.url?.startsWith('/api/')) handleApi(req, res).then(handled => { if (!handled) next(); }); else next(); }); } }],
  };
});
