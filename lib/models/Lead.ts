import mongoose, { Schema, Document } from 'mongoose';

export type LeadStatus = 'new' | 'contacted' | 'closed';
export type LeadSource = 'contact' | 'tour' | 'enquiry';

export interface ILead extends Document {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message?: string;
  source: LeadSource;
  status: LeadStatus;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    service: { type: String, trim: true },
    message: { type: String, trim: true },
    source: { type: String, enum: ['contact', 'tour', 'enquiry'], default: 'contact', index: true },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new', index: true },
  },
  { timestamps: true }
);

export const Lead = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
