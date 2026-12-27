import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ALLOWED_FILES = new Set([
  'pin-01-vision-binder-8-areas.jpg',
  'pin-02-vision-binder-40-habits.jpg',
  'pin-03-vision-binder-full-kit.jpg',
  'pin-04-life-binder-reset-checklist.jpg',
  'pin-05-3d-clay-5-steps-2027.jpg',
  'pin-06-3d-clay-8-areas-2027.jpg',
  'pin-dockly-auto-01.jpg',
  'pin-dockly-auto-02.jpg',
  'pin-dockly-auto-03.jpg',
  'pin-dockly-auto-04.jpg',
  'pin-dockly-auto-05.jpg',
  'pin-dockly-auto-06.jpg',
  'pin-dockly-auto-07.jpg',
  'pin-dockly-auto-08.jpg',
  'pin-dockly-auto-09.jpg',
  'pin-dockly-auto-10.jpg',
  'pin-dockly-auto-11.jpg',
  'pin-dockly-auto-12.jpg',
  'pin-dockly-auto-13.jpg',
  'pin-dockly-auto-14.jpg',
  'pin-dockly-auto-15.jpg',
  'pin-dockly-auto-16.jpg',
  'pin-dockly-auto-17.jpg',
  'pin-dockly-auto-18.jpg',
  'pin-dockly-auto-19.jpg',
  'pin-dockly-auto-20.jpg',
  'pin-dockly-auto-21.jpg',
  'pin-dockly-auto-22.jpg',
  'pin-dockly-auto-23.jpg',
  'pin-dockly-auto-24.jpg',
  'pin-dockly-auto-25.jpg',
  'pin-dockly-auto-26.jpg',
  'pin-dockly-auto-27.jpg',
  'pin-dockly-auto-28.jpg',
  'pin-dockly-auto-29.jpg',
  'pin-dockly-auto-30.jpg',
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
