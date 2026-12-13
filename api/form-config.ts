import type { IncomingMessage, ServerResponse } from 'node:http';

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

export default function handler(_req: IncomingMessage, res: ServerResponse): void {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.end(JSON.stringify({ accessKey: resolveWeb3FormsKey() }));
}
