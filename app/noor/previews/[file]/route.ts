import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ALLOWED_FILES = new Set([
  'noor-etsy-flatlay-01-overview.jpg',
  'noor-etsy-flatlay-02-quran-salah.jpg',
  'noor-etsy-flatlay-03-daily-ashra.jpg',
  'noor-etsy-flatlay-04-meal-eid.jpg',
]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  if (!ALLOWED_FILES.has(file)) {
    return new Response('Not found', { status: 404 });
  }
  const filePath = join(process.cwd(), 'antigravity', 'noor', 'previews', file);
  const bytes = await readFile(filePath);
  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
