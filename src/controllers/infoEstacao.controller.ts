import type { RequestHandler } from 'express';
import { criarHandlerMetropolitano } from './metropolitanoApi.handler.ts';

const INFO_ESTACAO_URL = process.env.BASE_URL + 'estadoServicoML/1.0.1/infoEstacao/';

export const getInfoById: RequestHandler = criarHandlerMetropolitano(
  INFO_ESTACAO_URL,
  (req) => `${req.params.id}`,
);

export const getTodos: RequestHandler = criarHandlerMetropolitano(
  INFO_ESTACAO_URL,
  () => 'todos',
);