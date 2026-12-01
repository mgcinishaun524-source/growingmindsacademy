import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import {
  buildRobotsTxt,
  buildSitemapXml,
  injectRouteSeoIntoHtml,
  resolveProductionOrigin,
  writePrerenderedBuildOutputs,
} from './src/seo/prerenderNode.mjs';
import { normalizePathname, resolvePageIdFromPath } from './src/seo/routeData.mjs';

export default defineConfig(({ mode }) => {
  const loadedEnv = loadEnv(mode, __dirname, '');
  const siteOrigin = resolveProductionOrigin({ ...process.env, ...loadedEnv });

  return {
    define: {
      __GMA_SITE_URL__: JSON.stringify(siteOrigin),
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'gma-seo-crawlability-and-prerender',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const rawUrl = req.url || '/';
            const [rawPathname, searchPart] = rawUrl.split('?');

            if (rawPathname === '/robots.txt') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
              res.end(buildRobotsTxt(siteOrigin));
              return;
            }

            if (rawPathname === '/sitemap.xml') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              res.end(buildSitemapXml(siteOrigin, __dirname));
              return;
            }

            // Redirect trailing slash on non-root public pages for canonical consistency
            if (rawPathname.length > 1 && rawPathname.endsWith('/')) {
              const cleanPath = normalizePathname(rawPathname);
              if (resolvePageIdFromPath(cleanPath)) {
                const target = searchPart ? `${cleanPath}?${searchPart}` : cleanPath;
                res.statusCode = 301;
                res.setHeader('Location', target);
                res.end();
                return;
              }
            }

            const accept = req.headers.accept || '';
            const isHtmlNav =
              req.method === 'GET' &&
              accept.includes('text/html') &&
              !rawPathname.startsWith('/@') &&
              !rawPathname.startsWith('/src/') &&
              !rawPathname.startsWith('/assets/') &&
              !rawPathname.startsWith('/node_modules/') &&
              !path.extname(rawPathname);

            if (!isHtmlNav) {
              return next();
            }

            const pageId = resolvePageIdFromPath(rawPathname);
            if (!pageId) {
              try {
                const template = fs.readFileSync(
                  path.resolve(__dirname, 'index.html'),
                  'utf8'
                );
                const transformed = await server.transformIndexHtml(rawUrl, template);
                const notFoundHtml = injectRouteSeoIntoHtml(transformed, {
                  siteOrigin,
                  pageId: 'home',
                  isNotFound: true,
                });
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(notFoundHtml);
                return;
              } catch {
                return next();
              }
            }

            return next();
          });
        },
        configurePreviewServer(server) {
          // `vite preview` must mirror the production host: resolve clean URLs to
          // their prerendered dist/<route>/index.html, 301 trailing slashes for
          // canonical consistency, and serve dist/404.html (HTTP 404) for unknown
          // paths. Vite's default SPA fallback would otherwise return the root
          // index.html — and therefore the wrong per-route SEO metadata — for
          // every route.
          server.middlewares.use((req, res, next) => {
            if (req.method !== 'GET') return next();

            const rawUrl = req.url || '/';
            const [rawPathname, searchPart] = rawUrl.split('?');

            if (
              rawPathname.startsWith('/@') ||
              rawPathname.startsWith('/assets/') ||
              path.extname(rawPathname)
            ) {
              return next();
            }

            if (rawPathname.length > 1 && rawPathname.endsWith('/')) {
              const cleanPath = normalizePathname(rawPathname);
              if (resolvePageIdFromPath(cleanPath)) {
                const target = searchPart ? `${cleanPath}?${searchPart}` : cleanPath;
                res.statusCode = 301;
                res.setHeader('Location', target);
                res.end();
                return;
              }
            }

            if (!(req.headers.accept || '').includes('text/html')) {
              return next();
            }

            const pageId = resolvePageIdFromPath(rawPathname);
            const distDir = path.resolve(__dirname, 'dist');
            const htmlPath = pageId
              ? path.join(
                  distDir,
                  rawPathname === '/'
                    ? 'index.html'
                    : `${rawPathname.replace(/^\/+|\/+$/g, '')}/index.html`
                )
              : path.join(distDir, '404.html');

            let html: string;
            try {
              html = fs.readFileSync(htmlPath, 'utf8');
            } catch {
              return next();
            }

            res.statusCode = pageId ? 200 : 404;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(html);
          });
        },
        transformIndexHtml: {
          order: 'post',
          handler(html, ctx) {
            if (!ctx || !ctx.originalUrl) return html;
            const pathname = ctx.originalUrl.split('?')[0];
            const pageId = resolvePageIdFromPath(pathname);
            return injectRouteSeoIntoHtml(html, {
              siteOrigin,
              pageId: pageId || 'home',
              isNotFound: pageId === null,
            });
          },
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          if (fs.existsSync(distDir)) {
            writePrerenderedBuildOutputs({
              distDir,
              rootDir: __dirname,
              siteOrigin,
            });
          }

          // Keep workspace /public/robots.txt and /public/sitemap.xml aligned with build origin & real mtimes
          const publicDir = path.resolve(__dirname, 'public');
          if (fs.existsSync(publicDir)) {
            fs.writeFileSync(
              path.resolve(publicDir, 'robots.txt'),
              buildRobotsTxt(siteOrigin),
              'utf8'
            );
            fs.writeFileSync(
              path.resolve(publicDir, 'sitemap.xml'),
              buildSitemapXml(siteOrigin, __dirname),
              'utf8'
            );
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/three')) return 'vendor-three';
            if (id.includes('node_modules/d3') || id.includes('node_modules/topojson')) {
              return 'vendor-geo';
            }
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
              return 'vendor-motion';
            }
            if (
              id.includes('node_modules/leaflet') ||
              id.includes('node_modules/react-leaflet') ||
              id.includes('node_modules/@react-leaflet')
            ) {
              return 'vendor-maps';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
