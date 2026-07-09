import mongoose, { Schema, Document } from 'mongoose';

export interface ITourPackage extends Document {
  title: string;
  duration: string;
  price: number;
  persons: string;
  rating: number;
  highlights: string[];
  emoji: string;
  intl: boolean;
  image?: string;
  order: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TourPackageSchema = new Schema<ITourPackage>(
  {
    title: { type: String, required: true, trim: true },
    duration: { type: String, default: '', trim: true },
    price: { type: Number, default: 0 },
    persons: { type: String, default: '2-6', trim: true },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    highlights: { type: [String], default: [] },
    emoji: { type: String, default: '🌴' },
    intl: { type: Boolean, default: false },
    image: { type: String },
    order: { type: Number, default: 0, index: true },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const TourPackage =
  mongoose.models.TourPackage || mongoose.model<ITourPackage>('TourPackage', TourPackageSchema);
