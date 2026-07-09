// Shared sanitizer + shared option lists for finance transactions.

export const TXN_CATEGORIES = [
  'insurance', 'travel', 'government', 'financial', 'printing', 'tours',
  'service-fee', 'commission', 'rent', 'salary', 'supplies', 'utilities', 'other',
];

export const TXN_METHODS = ['cash', 'upi', 'card', 'bank', 'other'];

export function sanitizeTransaction(body: Record<string, unknown>) {
  const type = body.type === 'expense' ? 'expense' : 'income';
  const amount = Math.max(0, Number(body.amount) || 0);
  const category = TXN_CATEGORIES.includes(String(body.category)) ? String(body.category) : 'other';
  const method = TXN_METHODS.includes(String(body.method)) ? String(body.method) : 'cash';
  let date = new Date();
  if (body.date) {
    const d = new Date(String(body.date));
    if (!Number.isNaN(d.getTime())) date = d;
  }
  return {
    type,
    amount,
    category,
    method,
    description: String(body.description || '').trim().slice(0, 300),
    date,
    relatedRequestId: body.relatedRequestId ? String(body.relatedRequestId).trim() : undefined,
  };
}
