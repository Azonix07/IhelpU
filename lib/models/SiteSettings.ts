import mongoose, { Schema, Document } from 'mongoose';

// Singleton settings document (we always use { key: 'site' }).

export interface ISiteSettings extends Document {
  key: string;
  data: Record<string, unknown>;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: 'site', index: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export const SiteSettingsModel =
  mongoose.models.SiteSettings || mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
