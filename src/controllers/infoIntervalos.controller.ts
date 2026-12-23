import type { RequestHandler } from 'express';
import { criarHandlerMetropolitano } from './metropolitanoApi.handler.ts';

const INFO_INTERVALOS_URL = process.env.BASE_URL + 'estadoServicoML/1.0.1/infoIntervalos/';

export const getIntervaloByLinhaDia: RequestHandler = criarHandlerMetropolitano(
  INFO_INTERVALOS_URL,
  (req) => `${req.params.linha}/${req.params.dia}`,
);
export const getIntervaloByLinhaDiaHora: RequestHandler = criarHandlerMetropolitano(
  INFO_INTERVALOS_URL,
  (req) => `${req.params.linha}/${req.params.dia}/${req.params.hora}`,
);
