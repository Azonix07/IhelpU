import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Transaction } from '@/lib/models/Transaction';
import { getSession } from '@/lib/auth/guards';
import { sanitizeTransaction } from '@/lib/validation/finance';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireAdmin() {
  const session = await getSession();
  return session?.role === 'admin';
}

type LeanTxn = {
  _id: unknown;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  method: string;
  date: Date;
  relatedRequestId?: string;
};

function summarize(txns: LeanTxn[]) {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  let income = 0, expense = 0, monthIncome = 0, monthExpense = 0;
  const byCategory: Record<string, number> = {};
  for (const t of txns) {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
    const inMonth = new Date(t.date) >= monthStart;
    if (inMonth) {
      if (t.type === 'income') monthIncome += t.amount;
      else monthExpense += t.amount;
    }
    if (t.type === 'expense') byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  }
  return {
    income,
    expense,
    net: income - expense,
    monthIncome,
    monthExpense,
    monthNet: monthIncome - monthExpense,
    count: txns.length,
    byCategory,
  };
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    await connectDB();
    const txns = (await Transaction.find({}).sort({ date: -1, createdAt: -1 }).lean()) as unknown as LeanTxn[];
    const items = txns.slice(0, 200).map((t) => ({ ...t, _id: String(t._id), date: new Date(t.date).toISOString() }));
    return NextResponse.json({ items, summary: summarize(txns) });
  } catch (err) {
    console.error('Admin finance list failed:', err);
    return NextResponse.json({ error: 'Database unavailable.' }, { status: 503 });
  }
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }
  const data = sanitizeTransaction(body);
  if (!data.amount) return NextResponse.json({ error: 'Amount is required.' }, { status: 400 });
  try {
    await connectDB();
    const created = await Transaction.create(data);
    return NextResponse.json({ success: true, item: { ...created.toObject(), _id: String(created._id) } });
  } catch (err) {
    console.error('Create transaction failed:', err);
    return NextResponse.json({ error: 'Could not save transaction.' }, { status: 503 });
  }
}
