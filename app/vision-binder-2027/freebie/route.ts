import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function GET() {
  const filePath = join(
    process.cwd(),
    'antigravity',
    'vision-binder-2027',
    '2027-vision-binder-freebie.pdf',
  );
  const bytes = await readFile(filePath);

  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="2027-vision-binder-freebie.pdf"',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
