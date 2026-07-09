import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER || 'ihelpyoukdr@gmail.com',
    pass: process.env.SMTP_PASS || '',
  },
});

interface MailOptions {
  subject: string;
  html: string;
  to?: string;
}

const FROM = `"I Help You Online" <${process.env.SMTP_USER || 'ihelpyoukdr@gmail.com'}>`;

export async function sendAdminMail({ subject, html, to }: MailOptions) {
  const adminEmail = to || process.env.ADMIN_EMAIL || 'ihelpyoukdr@gmail.com';

  try {
    await transporter.sendMail({ from: FROM, to: adminEmail, subject, html });
    return { success: true };
  } catch (error) {
    console.error('Admin email send failed:', error);
    return { success: false, error };
  }
}

/** Customer-facing transactional email (confirmations, status updates). Best-effort. */
export async function sendCustomerMail({ to, subject, html }: { to?: string; subject: string; html: string }) {
  if (!to) return { success: false as const, skipped: true };
  try {
    await transporter.sendMail({ from: FROM, to, subject, html });
    return { success: true as const };
  } catch (error) {
    console.error('Customer email send failed:', error);
    return { success: false as const, error };
  }
}

/** Shared branded email shell. */
export function emailLayout(heading: string, bodyHtml: string): string {
  return `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:24px">
      <div style="background:#2a4ee8;color:#fff;padding:20px 24px;border-radius:16px 16px 0 0">
        <div style="font-size:18px;font-weight:800">I Help You Online Kendram</div>
      </div>
      <div style="background:#fff;padding:24px;border-radius:0 0 16px 16px;border:1px solid #e5e7eb;border-top:none">
        <h2 style="margin:0 0 16px;color:#111827;font-size:20px">${heading}</h2>
        ${bodyHtml}
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0" />
        <p style="color:#6b7280;font-size:13px;margin:0">Kodungallur, Thrissur, Kerala · +91 70123 17336</p>
      </div>
    </div>`;
}
