import { Request, Response } from 'express';
import Variant from '../models/Variant';
import Item from '../models/Item';
import AuditLog from '../models/AuditLog'; // <--- THIS WAS MISSING
import { logChange } from '../services/AuditService';

// Create Variant
export const createVariant = async (req: Request, res: Response) => {
  try {
    const { itemId, name, sellingPrice, costPrice, quantity, properties } = req.body;
    const userId = req.headers['user-id'] as string || 'admin'; // Mock user

    const variant = new Variant({
      itemId, name, sellingPrice, costPrice, quantity, properties
    });

    const savedVariant = await variant.save();

    // Link to Item
    // Note: If itemId is invalid, this might silently fail or throw. 
    // Ideally check if item exists first.
    await Item.findByIdAndUpdate(itemId, { $push: { variants: savedVariant._id } });

    // Log Audit
    await logChange('VARIANT', savedVariant._id, 'CREATE', userId, {}, savedVariant.toObject());

    res.status(201).json(savedVariant);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Update Variant
export const updateVariant = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const userId = req.headers['user-id'] as string || 'admin';

    // 1. Fetch existing data (lean() converts to plain JS object)
    const oldVariant = await Variant.findById(id).lean();
    if (!oldVariant) {
        res.status(404).json({ message: "Variant not found" });
        return;
    }

    // 2. Perform Update
    const newVariant = await Variant.findByIdAndUpdate(id, updates, { new: true }).lean();

    // 3. Log Audit (Compare oldVariant vs updates)
    await logChange('VARIANT', id, 'UPDATE', userId, oldVariant, updates);

    res.status(200).json(newVariant);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Soft Delete Variant
export const deleteVariant = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.headers['user-id'] as string || 'admin';

    const oldVariant = await Variant.findById(id).lean();
    if (!oldVariant) {
        res.status(404).json({ message: "Variant not found" });
        return; 
    }
  
    // Update isDeleted flag
    await Variant.findByIdAndUpdate(id, { isDeleted: true });

    // Log the status change
    await logChange('VARIANT', id, 'UPDATE', userId, { isDeleted: false }, { isDeleted: true });
  
    res.status(200).json({ message: "Soft deleted" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Get Audit Logs
export const getAuditLogs = async (req: Request, res: Response) => {
  try {
    const { itemId, variantId } = req.query; // Check URL for filters
    let query: any = {};

    // If user asks for specific Item logs
    if (itemId) {
        query = { entityId: itemId, entityType: 'ITEM' };
    }
    // If user asks for specific Variant logs
    else if (variantId) {
        query = { entityId: variantId, entityType: 'VARIANT' };
    }

    // Pass the 'query' to find()
    const logs = await AuditLog.find(query)
      .sort({ createdAt: -1 })
      .limit(50);
      
    res.status(200).json(logs);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};