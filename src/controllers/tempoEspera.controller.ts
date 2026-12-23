import type { Request, RequestHandler } from 'express';
import { criarHandlerMetropolitano } from './metropolitanoApi.handler.ts';

const TEMPO_ESPERA_URL = process.env.BASE_URL + 'estadoServicoML/1.0.1/tempoEspera/';

export const getEstacaoTodos: RequestHandler = criarHandlerMetropolitano(
    TEMPO_ESPERA_URL,
    () => 'Estacao/todos');

export const getEstacaoById: RequestHandler = criarHandlerMetropolitano(
  TEMPO_ESPERA_URL,
  (req) => `Estacao/${req.params.id}`,
);

export const getLinhaById: RequestHandler = criarHandlerMetropolitano(
  TEMPO_ESPERA_URL,
  (req) => `Linha/${req.params.id}`,
);
