import { Router } from 'express';
import { getIntervaloByLinhaDia, getIntervaloByLinhaDiaHora } from '../controllers/infoIntervalos.controller.ts';

const router = Router();

router.get('/:linha/:dia', getIntervaloByLinhaDia);
router.get('/:linha/:dia/:hora', getIntervaloByLinhaDiaHora);

export default router;