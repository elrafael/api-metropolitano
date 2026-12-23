import type { RequestHandler } from 'express';
import { criarHandlerMetropolitano } from './metropolitanoApi.handler.ts';

const ESTADO_LINHA_URL = process.env.BASE_URL + 'estadoServicoML/1.0.1/estadoLinha/';

export const getLinhaById: RequestHandler = criarHandlerMetropolitano(
  ESTADO_LINHA_URL,
  (req) => `Linha/${req.params.id}`,
);

export const getTodos: RequestHandler = criarHandlerMetropolitano(
  ESTADO_LINHA_URL,
  () => 'todos',
);