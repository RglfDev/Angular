import { Router } from 'express';
import { getAllCriminals, getCriminalById, createCriminal, updateCriminal, deleteCriminal } from '../controllers/criminal.controller';

const router = Router();

router.get('/', getAllCriminals);
router.get('/:id', getCriminalById);
router.post('/', createCriminal);
router.put('/:id', updateCriminal);
router.delete('/:id', deleteCriminal);

export default router;