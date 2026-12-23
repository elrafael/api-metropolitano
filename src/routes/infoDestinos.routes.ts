import { Router } from 'express';

import { getInfoDestinos } from '../controllers/infoDestinos.controller.ts';

const router = Router();

router.get('/todos', getInfoDestinos);

export default router;