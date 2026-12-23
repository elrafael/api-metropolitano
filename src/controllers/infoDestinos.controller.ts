import type { RequestHandler } from 'express';
import { criarHandlerMetropolitano } from './metropolitanoApi.handler.ts';

const INFO_DESTINOS_URL = process.env.BASE_URL + 'estadoServicoML/1.0.1/infoDestinos/';

export const getInfoDestinos: RequestHandler = criarHandlerMetropolitano(
  INFO_DESTINOS_URL,
  () => 'todos',
);