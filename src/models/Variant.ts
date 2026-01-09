import mongoose, { Schema, Document } from 'mongoose';

export interface IVariant extends Document {
  itemId: mongoose.Types.ObjectId;
  name: string;
  sellingPrice: number;
  costPrice: number;
  quantity: number;
  properties: Map<string, any>; // Flexible Key-Value pairs
  isDeleted: boolean; // For Soft Delete (Bonus)
}

const VariantSchema: Schema = new Schema({
  itemId: { type: Schema.Types.ObjectId, ref: 'Item', required: true },
  name: { type: String, required: true },
  sellingPrice: { type: Number, required: true },
  costPrice: { type: Number, required: true },
  quantity: { type: Number, required: true },
  // Map allows dynamic key-value pairs (e.g., { "spiceLevel": "High", "portion": "Large" })
  properties: { 
    type: Map,
    of: String 
  },
  isDeleted: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model<IVariant>('Variant', VariantSchema);