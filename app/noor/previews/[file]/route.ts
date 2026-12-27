import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ALLOWED_FILES = new Set([
  'noor-etsy-flatlay-01-overview.jpg',
  'noor-etsy-flatlay-02-quran-salah.jpg',
  'noor-etsy-flatlay-03-daily-ashra.jpg',
  'noor-etsy-flatlay-04-meal-eid.jpg',
  'little-stars-hero-1x1.jpg',
  'little-stars-16-stickers.jpg',
  'noor-clipart-hero-1x1.jpg',
  'noor-clipart-transparent-proof.jpg',
  'pin-01-watercolor-clipart-bundle.jpg',
  'pin-02-sage-quran-planner-2027.jpg',
  'pin-03-blush-muslimah-3in1-bundle.jpg',
  'pin-04-terracotta-lineart-ramadan.jpg',
  'pin-05-6in1-muslim-planner-bundle.jpg',
  'pin-06-little-stars-kids-girls-bundle.jpg',
  'pin-dec22-kids-star-countdown.jpg',
  'pin-dec23-kids-good-deed-jar.jpg',
  'pin-dec24-eid-money-envelopes.jpg',
  'pin-dec25-16-pastel-stickers.jpg',
  'pin-dec26-eid-gift-tags.jpg',
  'pin-dec27-clipart-objects.jpg',
  'pin-dec28-clipart-badges.jpg',
  'pin-dec29-clipart-cozy-decor.jpg',
  'pin-dec30-transparent-png-proof.jpg',
  'pin-dec31-free-countdown-pdf.jpg',
  'pin-jan01-114-surah-checklist.jpg',
  'pin-jan02-30-daily-ashra.jpg',
  'pin-jan03-suhoor-meal-zakat.jpg',
  'pin-jan04-free-zakat-estimator.jpg',
  'pin-jan05-kids-certificate-puzzle.jpg',
  'reel-01-ramadan-2027-planner-lifestyle.mp4',
  'reel-02-little-stars-kids-lifestyle.mp4',
  'reel-03-watercolor-clipart-crafter-lifestyle.mp4',
  'pin-noor-clay-01-muslimah-discipline-2027.jpg',
  'pin-noor-clay-02-muslimah-daily-routine-2027.jpg',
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
  const contentType = file.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg';
  return new Response(bytes, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
