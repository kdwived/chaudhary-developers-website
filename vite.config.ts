import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

const PROJECT_SLUGS = [
  'noida-3bhk-110',
  'sky-homes-2bhk',
  'sidh-apartment-4bhk',
  'shoolin-home-3bhk',
  'grah-pravesh',
  'ashirwad-apartment-4bhk',
  'ambika-apartment',
  'riverside-4bhk',
  'riverside-plots',
  'riverside-villas',
];

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const rawKey = (
    env.VITE_WEB3FORMS_ACCESS_KEY ||
    env.WEB3FORMS_ACCESS_KEY ||
    env.WEB3FORMS_KEY ||
    env.Web_three_form ||
    process.env.VITE_WEB3FORMS_ACCESS_KEY ||
    process.env.WEB3FORMS_ACCESS_KEY ||
    process.env.WEB3FORMS_KEY ||
    process.env.Web_three_form ||
    ''
  ).trim();
  const uuidMatch = rawKey.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  const cleanKey = uuidMatch ? uuidMatch[0].toLowerCase() : rawKey;
  const hasBuildKey = Boolean(cleanKey && cleanKey !== 'YOUR_ACTUAL_ACCESS_KEY' && !cleanKey.startsWith('YOUR_'));

  const projectInputs = Object.fromEntries(
    PROJECT_SLUGS.map((slug) => [
      `project_${slug.replace(/-/g, '_')}`,
      path.resolve(import.meta.dirname, `projects/${slug}.html`),
    ])
  );

  return {
    ...(hasBuildKey
      ? {
          define: {
            'import.meta.env.VITE_WEB3FORMS_ACCESS_KEY': JSON.stringify(cleanKey),
          },
        }
      : {}),
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(import.meta.dirname, 'index.html'),
          about: path.resolve(import.meta.dirname, 'about.html'),
          projects: path.resolve(import.meta.dirname, 'projects.html'),
          blog: path.resolve(import.meta.dirname, 'blog.html'),
          referral: path.resolve(import.meta.dirname, 'referral.html'),
          reviews: path.resolve(import.meta.dirname, 'reviews.html'),
          contact: path.resolve(import.meta.dirname, 'contact.html'),
          privacy: path.resolve(import.meta.dirname, 'privacy.html'),
          ...projectInputs,
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and mirrors clean extensionless HTML routes for static hosts.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const cleanRoutes = [
            'about',
            'projects',
            'blog',
            'referral',
            'reviews',
            'contact',
            'privacy',
            ...PROJECT_SLUGS.map((slug) => `projects/${slug}`),
          ];

          for (const route of cleanRoutes) {
            const builtHtml = path.resolve(distDir, `${route}.html`);
            const routeDir = path.resolve(distDir, route);
            if (fs.existsSync(builtHtml)) {
              fs.mkdirSync(routeDir, {recursive: true});
              fs.copyFileSync(builtHtml, path.resolve(routeDir, 'index.html'));
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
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
