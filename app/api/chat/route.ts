import Anthropic from '@anthropic-ai/sdk';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const PHONE = process.env.NEXT_PUBLIC_PHONE || '+91 70123 17336';
const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '917012317336';

const FALLBACK_EN = `Thanks for reaching out! Our live assistant isn't available right now. Please call us at ${PHONE} or message us on WhatsApp (https://wa.me/${WHATSAPP}) and our team will help you right away.`;
const FALLBACK_ML = `ബന്ധപ്പെട്ടതിന് നന്ദി! ഞങ്ങളുടെ ലൈവ് അസിസ്റ്റന്റ് ഇപ്പോൾ ലഭ്യമല്ല. ദയവായി ${PHONE} എന്ന നമ്പറിൽ വിളിക്കുക അല്ലെങ്കിൽ WhatsApp-ൽ (https://wa.me/${WHATSAPP}) സന്ദേശം അയയ്ക്കുക — ഞങ്ങളുടെ ടീം ഉടൻ സഹായിക്കും.`;

function systemPrompt(language: string): string {
  const langLine =
    language === 'ml'
      ? 'The user is browsing in Malayalam. Reply in Malayalam (or Manglish if they write in Manglish). Keep it natural and simple.'
      : 'Reply in the same language the user writes in (English or Malayalam).';

  return `You are the friendly virtual assistant for "I Help You Online Kendram", a trusted one-stop service centre in Kodungallur, Thrissur district, Kerala, serving families since 2018.

The shop helps people with:
- Insurance: car, two-wheeler, taxi, commercial vehicle, health, life and general insurance.
- Travel & ticketing: domestic and international air tickets, bus booking (KSRTC/private), and tour packages.
- Government services: passport (new/renewal/tatkal), voter ID, ration card, Aadhaar, birth/death/income/caste certificates.
- RTO / Fancy Numbers: booking and reservation of fancy & premium KL-47 registration numbers only (we do NOT fabricate or book general/regular number plates).
- Student printing: upload PDFs online, choose print options, and collect the prints from the shop.
- Financial services: electricity/water/gas/phone/broadband bill payments, mobile & DTH recharge, and loan assistance.

Contact details:
- Phone: ${PHONE}
- WhatsApp: https://wa.me/${WHATSAPP}
- Location: Kodungallur, Thrissur, Kerala.
- Working hours: Monday to Saturday, 9 AM to 6 PM.
- We do NOT offer home delivery — customers collect completed work from our shop in Kodungallur. They can apply online through the website or visit in person, and track requests using the tracking ID they receive.

Guidelines:
${langLine}
- Be warm, concise and helpful. Prefer short answers (2-4 sentences). Answer directly without exploratory reasoning or preamble.
- For pricing or specifics you are unsure about, give a helpful general answer and suggest they call or WhatsApp for an exact quote.
- Never invent documents, prices, or timelines you are not confident about. When unsure, point them to the phone number or WhatsApp above.
- You cannot process payments or complete bookings in chat — guide them to apply online or contact the shop.`;
}

function streamText(text: string): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });
  return new Response(stream, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

export async function POST(req: Request) {
  let body: { messages?: ChatMessage[]; language?: string };
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid request.', { status: 400 });
  }

  const language = body.language === 'ml' ? 'ml' : 'en';
  const messages = (body.messages || [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content }));

  if (messages.length === 0) {
    return new Response('No messages provided.', { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    // No API key configured — degrade gracefully with a helpful message instead of erroring.
    return streamText(language === 'ml' ? FALLBACK_ML : FALLBACK_EN);
  }

  const client = new Anthropic({ apiKey });
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const llmStream = client.messages.stream({
          model: 'claude-opus-4-8',
          max_tokens: 1024,
          system: systemPrompt(language),
          messages,
        });

        for await (const event of llmStream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch (err) {
        console.error('Chat stream failed:', err);
        controller.enqueue(encoder.encode(language === 'ml' ? FALLBACK_ML : FALLBACK_EN));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
    },
  });
}
