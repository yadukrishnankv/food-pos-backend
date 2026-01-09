import { Request, Response } from 'express';
import Item from '../models/Item';
import { logChange } from '../services/AuditService';

// Create Item
export const createItem = async (req: Request, res: Response) => {
  try {
    const { name, brand, category, productCode, branchId } = req.body;
    const userId = req.headers['user-id'] as string || 'admin';

    const item = new Item({ name, brand, category, productCode, branchId });
    const savedItem = await item.save();

    // Log Audit
    await logChange('ITEM', savedItem._id, 'CREATE', userId, {}, savedItem.toObject());

    res.status(201).json(savedItem);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Update Item
export const updateItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const userId = req.headers['user-id'] as string || 'admin';

    const oldItem = await Item.findById(id).lean();
    if (!oldItem) {
        res.status(404).json({ message: "Item not found" });
        return; 
    }

    const newItem = await Item.findByIdAndUpdate(id, updates, { new: true }).lean();

    await logChange('ITEM', id, 'UPDATE', userId, oldItem, updates);

    res.status(200).json(newItem);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Items (Optional helper)
export const getItems = async (req: Request, res: Response) => {
  try {
    const items = await Item.find().populate('variants'); // Show variants inside items
    res.status(200).json(items);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};