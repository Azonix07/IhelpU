// Shared sanitizer for service payloads (used by the admin create/update routes).

const CATEGORY_IDS = ['insurance', 'travel', 'government', 'financial'];
const FLOWS = ['number-plate', 'insurance-quote', 'ticket-booking', 'document-request', 'bill-payment', 'generic-request'];

function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}

export function sanitizeService(body: Record<string, unknown>) {
  const title = String(body.title || '').trim();
  const categoryId = CATEGORY_IDS.includes(String(body.categoryId)) ? String(body.categoryId) : 'insurance';
  const flow = FLOWS.includes(String(body.onlineFlow)) ? String(body.onlineFlow) : undefined;
  const priceRaw = body.startingPrice;
  return {
    slug: String(body.slug || '').trim() || slugify(title) || `service-${categoryId}`,
    categoryId,
    title,
    description: String(body.description || '').trim(),
    iconName: String(body.iconName || 'Shield').trim() || 'Shield',
    onlineAvailable: body.onlineAvailable === undefined ? true : Boolean(body.onlineAvailable),
    onlineFlow: flow,
    estimatedDays: body.estimatedDays ? String(body.estimatedDays).trim() : undefined,
    startingPrice: priceRaw === '' || priceRaw === undefined || priceRaw === null ? undefined : Number(priceRaw) || 0,
    order: Number(body.order) || 0,
    active: body.active === undefined ? true : Boolean(body.active),
  };
}
