import { promises as fs } from 'fs';
import path from 'path';

// PDFs are stored OUTSIDE /public (never publicly guessable) and served only via
// the admin-guarded download route — "secure PDF handling". Swap this helper for
// Cloudinary/S3 in production by keeping the same signature.

const ROOT = path.join(process.cwd(), 'uploads', 'prints');

function safeId(id: string) {
  return id.replace(/[^A-Za-z0-9-]/g, '');
}
function safeName(name: string) {
  return path.basename(name).replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 120) || 'file.pdf';
}

export async function savePrintFile(requestId: string, filename: string, buffer: Buffer): Promise<string> {
  const dir = path.join(ROOT, safeId(requestId));
  await fs.mkdir(dir, { recursive: true });
  const storedName = safeName(filename);
  await fs.writeFile(path.join(dir, storedName), buffer);
  return storedName;
}

export function resolvePrintFile(requestId: string, storedName: string): string {
  return path.join(ROOT, safeId(requestId), safeName(storedName));
}
