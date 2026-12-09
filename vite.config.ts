import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

/**
 * Serves root /assets during `vite dev` without moving or duplicating existing
 * business photography and client logos, while keeping GitHub Pages root `/` deployment direct.
 */
function serveRootAssetsInDev(): Plugin {
  const assetsRoot = path.resolve(__dirname, 'assets');
  return {
    name: 'serve-root-assets',
    configureServer(server) {
      server.middlewares.use('/assets', (req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        const filePath = path.join(assetsRoot, cleanUrl);
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = path.extname(filePath).toLowerCase();
          const mime: Record<string, string> = {
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.png': 'image/png',
            '.svg': 'image/svg+xml',
            '.glb': 'model/gltf-binary',
            '.gltf': 'model/gltf+json',
            '.mp4': 'video/mp4'
          };
          res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
          fs.createReadStream(filePath).pipe(res);
          return;
        }
        next();
      });
    }
  };
}

/**
 * Emits a classic deferred script without `type="module"` or `crossorigin` attributes
 * so the site launches seamlessly both on GitHub Pages HTTPS and when double-clicked via `file://`.
 */
function classicBundlePlugin(): Plugin {
  return {
    name: 'classic-bundle-html',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html
          .replace(/<link rel="modulepreload"[^>]*>\s*/gi, '')
          .replace(/(<link rel="stylesheet")\s+crossorigin(\s+href="\.\/world-assets\/)/gi, '$1$2')
          .replace(/<script type="module"(?:\s+crossorigin)?([^>]*)><\/script>/gi, '<script defer$1></script>');
      }
    }
  };
}

export default defineConfig({
  root: 'app-src',
  base: './',
  publicDir: false,
  plugins: [react(), serveRootAssetsInDev(), classicBundlePlugin()],
  build: {
    outDir: '..',
    assetsDir: 'world-assets',
    emptyOutDir: false,
    chunkSizeWarningLimit: 1800,
    rollupOptions: {
      output: {
        format: 'iife',
        name: 'GangaWorldApp',
        inlineDynamicImports: true
      }
    }
  }
});
