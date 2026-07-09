import mongoose, { Schema, Document } from 'mongoose';

// A single money movement — income (a service earning) or expense (a cost/bill).
// Powers the admin Finance / cost & bill management section.

export type TxnType = 'income' | 'expense';

export interface ITransaction extends Document {
  type: TxnType;
  category: string;
  description: string;
  amount: number;
  method: string;
  date: Date;
  relatedRequestId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema = new Schema<ITransaction>(
  {
    type: { type: String, enum: ['income', 'expense'], required: true, index: true },
    category: { type: String, default: 'general' },
    description: { type: String, default: '' },
    amount: { type: Number, required: true, min: 0 },
    method: { type: String, default: 'cash' },
    date: { type: Date, required: true, index: true },
    relatedRequestId: { type: String },
  },
  { timestamps: true }
);

export const Transaction =
  mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);
