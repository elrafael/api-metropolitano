import { Router } from 'express';
import tempoEsperaRoutes from './tempoEspera.routes.ts';
import infoEstacaoRoutes from './infoEstacao.routes.ts';
import estadoLinhaRoutes from './estadoLinha.routes.ts';
import infoIntervalosRoutes from './infoIntervalos.routes.ts';
import infoDestinosRoutes from './infoDestinos.routes.ts';

const router = Router();

router.use('/tempoEspera', tempoEsperaRoutes);
router.use('/infoEstacao', infoEstacaoRoutes);
router.use('/estadoLinha', estadoLinhaRoutes);
router.use('/infoIntervalos', infoIntervalosRoutes);
router.use('/infoDestinos', infoDestinosRoutes);

export default router;