import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

export default defineConfig({
  root: 'src',
  base: '/PranabSantra/',
  plugins: [
    {
      name: 'copy-root-assets',
      closeBundle() {
        const srcAssets = resolve(__dirname, 'assets');
        const distAssets = resolve(__dirname, 'dist/assets');
        if (fs.existsSync(srcAssets)) {
          fs.mkdirSync(distAssets, { recursive: true });
          fs.cpSync(srcAssets, distAssets, { recursive: true });
        }
      },
      configureServer(server) {
        server.middlewares.use('/assets', (req, res, next) => {
          const filePath = resolve(__dirname, 'assets', req.url.replace(/^\//, ''));
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            fs.createReadStream(filePath).pipe(res);
          } else {
            next();
          }
        });
        server.middlewares.use('/PranabSantra/assets', (req, res, next) => {
          const filePath = resolve(__dirname, 'assets', req.url.replace(/^\//, ''));
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            fs.createReadStream(filePath).pipe(res);
          } else {
            next();
          }
        });
      }
    }
  ],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        idguard: resolve(__dirname, 'src/projects/idguard-ai.html'),
        qfundtrack: resolve(__dirname, 'src/projects/q-fundtrack.html')
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
