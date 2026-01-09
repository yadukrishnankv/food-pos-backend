import express from 'express';
import { createItem, updateItem, getItems } from '../controllers/ItemController';

const router = express.Router();

router.post('/', createItem);
router.put('/:id', updateItem);
router.get('/', getItems);

export default router;