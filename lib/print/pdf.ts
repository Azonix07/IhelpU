// Best-effort, dependency-free PDF page count from raw bytes.
// Works for the vast majority of student PDFs (Word/LaTeX/scanner exports).
// Returns 0 when it can't determine (e.g. object-stream-compressed) so the UI
// can ask the user to enter the page count manually.

export function estimatePdfPages(bytes: Uint8Array): number {
  // Not a PDF? (%PDF- header)
  const head = new TextDecoder('latin1').decode(bytes.subarray(0, 5));
  if (head !== '%PDF-') return 0;

  const text = new TextDecoder('latin1').decode(bytes);

  // 1) Most reliable when uncompressed: the page tree's /Count.
  const counts = [...text.matchAll(/\/Count\s+(\d+)/g)].map((m) => parseInt(m[1], 10)).filter((n) => n > 0);
  if (counts.length) return Math.max(...counts);

  // 2) Fallback: count page objects (/Type /Page but not /Pages).
  const pageMatches = text.match(/\/Type\s*\/Page(?![a-zA-Z])/g);
  if (pageMatches && pageMatches.length) return pageMatches.length;

  return 0;
}

export function isPdf(file: File): boolean {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
}
