import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');
const PORT = Number(process.env.PORT || 3000);

const STATIC_PAGE_ROUTES = ['about', 'projects', 'blog', 'referral', 'reviews', 'contact', 'privacy'] as const;
const PROJECT_SLUGS = new Set([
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
]);

function resolveWeb3FormsKey(): string {
  const candidates = [
    process.env.VITE_WEB3FORMS_ACCESS_KEY,
    process.env.WEB3FORMS_ACCESS_KEY,
    process.env.WEB3FORMS_KEY,
    process.env.Web_three_form,
  ];
  for (const candidate of candidates) {
    const val = typeof candidate === 'string' ? candidate.trim() : '';
    if (!val || val === 'YOUR_ACTUAL_ACCESS_KEY' || val.startsWith('YOUR_')) {
      continue;
    }
    const uuidMatch = val.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    return uuidMatch ? uuidMatch[0].toLowerCase() : val;
  }
  return '';
}

async function startServer(): Promise<void> {
  const app = express();

  // Runtime config endpoint so user secrets configured in AI Studio Secrets
  // are picked up dynamically even after static build.
  app.get('/api/form-config', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.json({ accessKey: resolveWeb3FormsKey() });
  });

  const isProd =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event === 'start' &&
      fs.existsSync(path.join(distDir, 'index.html')));

  if (isProd) {
    for (const route of STATIC_PAGE_ROUTES) {
      app.get([`/${route}`, `/${route}/`], (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, `${route}.html`));
      });
    }
    app.get(['/projects/:slug', '/projects/:slug/'], (req: Request, res: Response) => {
      const slug = String(req.params.slug || '').replace(/\.html$/, '');
      if (PROJECT_SLUGS.has(slug)) {
        res.sendFile(path.join(distDir, `projects/${slug}.html`));
        return;
      }
      res.sendFile(path.join(distDir, 'projects.html'));
    });

    app.use(express.static(distDir));
    app.get('{*path}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    const sendDevHtml = async (req: Request, res: Response, next: express.NextFunction, fileRel: string) => {
      try {
        const template = fs.readFileSync(path.resolve(rootDir, fileRel), 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        next(err);
      }
    };

    for (const route of STATIC_PAGE_ROUTES) {
      app.get([`/${route}`, `/${route}/`], (req: Request, res: Response, next) =>
        sendDevHtml(req, res, next, `${route}.html`)
      );
    }

    app.get(['/projects/:slug', '/projects/:slug/'], (req: Request, res: Response, next) => {
      const slug = String(req.params.slug || '').replace(/\.html$/, '');
      if (PROJECT_SLUGS.has(slug)) {
        return sendDevHtml(req, res, next, `projects/${slug}.html`);
      }
      return sendDevHtml(req, res, next, 'projects.html');
    });

    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
