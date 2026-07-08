import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceRequest extends Document {
  requestId: string;
  userId?: mongoose.Types.ObjectId;
  type: string;
  name: string;
  phone: string;
  email?: string;
  status: 'pending' | 'confirmed' | 'processing' | 'ready' | 'delivered' | 'completed';
  data: Record<string, unknown>;
  timeline: Array<{ status: string; message: string; date: Date }>;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceRequestSchema = new Schema<IServiceRequest>(
  {
    requestId: { type: String, required: true, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    type: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    status: { type: String, enum: ['pending', 'confirmed', 'processing', 'ready', 'delivered', 'completed'], default: 'pending' },
    data: { type: Schema.Types.Mixed, default: {} },
    timeline: [{
      status: String,
      message: String,
      date: { type: Date, default: Date.now },
    }],
  },
  { timestamps: true }
);

export const ServiceRequest = mongoose.models.ServiceRequest || mongoose.model<IServiceRequest>('ServiceRequest', ServiceRequestSchema);
