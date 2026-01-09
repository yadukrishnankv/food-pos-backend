import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLog extends Document {
  entityType: 'ITEM' | 'VARIANT';
  entityId: mongoose.Types.ObjectId;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  userId: string; // ID of the user performing the action
  changes: Array<{
    field: string;
    oldValue: any;
    newValue: any;
  }>;
  createdAt: Date;
}

const AuditLogSchema: Schema = new Schema({
  entityType: { type: String, required: true, enum: ['ITEM', 'VARIANT'] },
  entityId: { type: Schema.Types.ObjectId, required: true },
  action: { type: String, required: true },
  userId: { type: String, required: true }, 
  changes: [{
    field: String,
    oldValue: Schema.Types.Mixed,
    newValue: Schema.Types.Mixed
  }]
}, { timestamps: true });

export default mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);