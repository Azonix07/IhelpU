import mongoose, { Schema, Document } from 'mongoose';

// A single service item within a category (insurance / travel / government /
// financial). The 4 category groups themselves are fixed in code
// (SERVICE_CATEGORY_META); this model holds the editable items.

export interface IService extends Document {
  slug: string;
  categoryId: string;
  title: string;
  description: string;
  iconName: string;
  onlineAvailable: boolean;
  onlineFlow?: string;
  estimatedDays?: string;
  startingPrice?: number;
  order: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    slug: { type: String, required: true, index: true },
    categoryId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    iconName: { type: String, default: 'Shield' },
    onlineAvailable: { type: Boolean, default: true },
    onlineFlow: { type: String },
    estimatedDays: { type: String },
    startingPrice: { type: Number },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Service =
  mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);
