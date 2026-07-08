import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import { getSession } from '@/lib/auth/guards';
import { resolvePrintFile } from '@/lib/print/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_req: Request, { params }: { params: { requestId: string; filename: string } }) {
  const session = await getSession();
  if (session?.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const filename = decodeURIComponent(params.filename);
  const filePath = resolvePrintFile(params.requestId, filename);

  try {
    const file = await fs.readFile(filePath);
    return new NextResponse(new Uint8Array(file), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${filename}"`,
        'Cache-Control': 'private, no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'File not found.' }, { status: 404 });
  }
}
