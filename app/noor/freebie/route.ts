import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function GET() {
  const filePath = join(
    process.cwd(),
    'antigravity',
    'noor',
    'ramadan-2027-freebie-countdown.pdf',
  );
  const bytes = await readFile(filePath);

  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="ramadan-2027-freebie-countdown.pdf"',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
