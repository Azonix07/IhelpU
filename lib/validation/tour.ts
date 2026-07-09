// Shared sanitizer for tour package payloads (used by the admin create/update routes).

type SanitizedTour = {
  title: string;
  duration: string;
  price: number;
  persons: string;
  rating: number;
  highlights: string[];
  emoji: string;
  intl: boolean;
  order: number;
  active: boolean;
  image?: string;
};

export function sanitizeTour(body: Record<string, unknown>): SanitizedTour {
  const highlights = Array.isArray(body.highlights)
    ? body.highlights.map((h) => String(h).trim()).filter(Boolean).slice(0, 8)
    : String(body.highlights || '')
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean)
        .slice(0, 8);
  const out: SanitizedTour = {
    title: String(body.title || '').trim(),
    duration: String(body.duration || '').trim(),
    price: Number(body.price) || 0,
    persons: String(body.persons || '2-6').trim(),
    rating: Math.min(5, Math.max(0, Number(body.rating) || 4.8)),
    highlights,
    emoji: String(body.emoji || '🌴').trim().slice(0, 4) || '🌴',
    intl: Boolean(body.intl),
    order: Number(body.order) || 0,
    active: body.active === undefined ? true : Boolean(body.active),
  };
  // Only touch `image` when the caller explicitly sends the key. This lets a
  // partial update (e.g. hide/show, which doesn't carry the heavy image) leave
  // the banner untouched, while an explicit '' still clears it. An empty string
  // (not undefined) is used to clear because Mongoose drops undefined fields.
  if ('image' in body) {
    out.image = body.image ? String(body.image).trim() : '';
  }
  return out;
}
