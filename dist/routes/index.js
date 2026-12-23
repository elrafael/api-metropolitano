import { Router } from 'express';
import tempoEsperaRoutes from './tempoEspera.routes.js';
import infoEstacaoRoutes from './infoEstacao.routes.js';
const router = Router();
router.use('/tempoEspera', tempoEsperaRoutes);
router.use('/infoEstacao', infoEstacaoRoutes);
export default router;
