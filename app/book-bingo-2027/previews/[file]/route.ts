import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ALLOWED_FILES = new Set([
  'pin-01-book-bingo-2027-classic.jpg',
  'pin-02-book-bingo-2027-journal-bundle.jpg',
  'pin-03-bookshelf-tracker-2027.jpg',
  'pin-04-bookish-stickers-2027.jpg',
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
    'book-bingo-2027',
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
