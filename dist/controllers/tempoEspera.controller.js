import { criarHandlerMetropolitano } from './metropolitanoApi.handler.js';
const TEMPO_ESPERA_URL = process.env.BASE_URL + 'estadoServicoML/1.0.1/tempoEspera/';
const handlerTempoEspera = (obterCaminho) => criarHandlerMetropolitano(TEMPO_ESPERA_URL, obterCaminho);
export const getEstacaoTodos = handlerTempoEspera(() => 'Estacao/todos');
export const getEstacaoById = handlerTempoEspera((req) => `Estacao/${req.params.id}`);
export const getLinhaById = handlerTempoEspera((req) => `Linha/${req.params.id}`);
