import { Router } from 'express';

import { getLinhaById, getTodos } from '../controllers/estadoLinha.controller.ts';

const router = Router();

router.get('/todos', getTodos);
router.get('/linha/:id', getLinhaById);

export default router;