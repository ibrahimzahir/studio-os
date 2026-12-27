import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ALLOWED_FILES = new Set([
  'pin-01-vision-binder-8-areas.jpg',
  'pin-02-vision-binder-40-habits.jpg',
  'pin-03-vision-binder-full-kit.jpg',
  'pin-04-life-binder-reset-checklist.jpg',
  'pin-05-3d-clay-5-steps-2027.jpg',
  'pin-06-3d-clay-8-areas-2027.jpg',
]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  if (!ALLOWED_FILES.has(file)) {
    return new Response('Not found', { status: 404 });
  }

  const filePath = join(
    process.cwd(),
    'antigravity',
    'vision-binder-2027',
    'previews',
    file,
  );
  const bytes = await readFile(filePath);

  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
