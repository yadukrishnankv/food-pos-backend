// src/routes/variantRoutes.ts
import express from 'express';
import { 
  createVariant, 
  updateVariant, 
  deleteVariant, 
  getAuditLogs 
} from '../controllers/VariantController';

const router = express.Router();

router.get('/logs', getAuditLogs);
router.post('/', createVariant);
router.put('/:id', updateVariant);
router.delete('/:id', deleteVariant);

export default router;