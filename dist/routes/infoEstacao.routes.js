import { Router } from 'express';
import { getInfoById } from '../controllers/infoEstacao.controller.js';
const router = Router();
router.get('/:id', getInfoById);
export default router;
