import { Router } from 'express';
import { getEstacaoTodos, getEstacaoById, getLinhaById } from '../controllers/tempoEspera.controller.ts';

const router = Router();

router.get('/Estacao/todos', getEstacaoTodos);
router.get('/Estacao/:id', getEstacaoById);
router.get('/Linha/:id', getLinhaById);

export default router;