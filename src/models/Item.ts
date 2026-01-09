// src/models/Item.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IItem extends Document {
  name: string;
  brand: string;
  category: string;
  productCode: string;
  branchId: string;
  variants: mongoose.Types.ObjectId[];
}

const ItemSchema: Schema = new Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  productCode: { type: String, required: true, unique: true },
  branchId: { type: String, required: true },
  variants: [{ type: Schema.Types.ObjectId, ref: 'Variant' }]
}, { timestamps: true });

export default mongoose.model<IItem>('Item', ItemSchema);