import { criarHandlerMetropolitano } from './metropolitanoApi.handler.js';
const INFO_ESTACAO_URL = process.env.BASE_URL + 'estadoServicoML/1.0.1/infoEstacao/';
export const getInfoById = criarHandlerMetropolitano(INFO_ESTACAO_URL, (req) => `${req.params.id}`);
