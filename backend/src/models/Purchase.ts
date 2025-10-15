import mongoose, { Document, Schema } from 'mongoose';

export interface IPurchase extends Document {
  user: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  amount: number;
  transactionId: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  sslcommerzSessionKey?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PurchaseSchema: Schema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  transactionId: {
    type: String,
    required: true,
    unique: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  sslcommerzSessionKey: {
    type: String
  }
}, {
  timestamps: true
});

export default mongoose.model<IPurchase>('Purchase', PurchaseSchema);
