// Shared sanitizer for tour package payloads (used by the admin create/update routes).

export function sanitizeTour(body: Record<string, unknown>) {
  const highlights = Array.isArray(body.highlights)
    ? body.highlights.map((h) => String(h).trim()).filter(Boolean).slice(0, 8)
    : String(body.highlights || '')
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean)
        .slice(0, 8);
  return {
    title: String(body.title || '').trim(),
    duration: String(body.duration || '').trim(),
    price: Number(body.price) || 0,
    persons: String(body.persons || '2-6').trim(),
    rating: Math.min(5, Math.max(0, Number(body.rating) || 4.8)),
    highlights,
    emoji: String(body.emoji || '🌴').trim().slice(0, 4) || '🌴',
    intl: Boolean(body.intl),
    image: body.image ? String(body.image).trim() : undefined,
    order: Number(body.order) || 0,
    active: body.active === undefined ? true : Boolean(body.active),
  };
}
