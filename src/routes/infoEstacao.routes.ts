import { Router } from 'express';
import { getInfoById, getTodos } from '../controllers/infoEstacao.controller.ts';

const router = Router();


router.get('/todos', getTodos);
router.get('/:id', getInfoById);

export default router;