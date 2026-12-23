import { MetropolitanoTokenError, obterAccessToken } from '../services/metropolitanoToken.service.js';
export const criarHandlerMetropolitano = (endpointBase, obterCaminho) => async (req, res) => {
    try {
        const token = await obterAccessToken();
        const upstreamResponse = await fetch(endpointBase + obterCaminho(req), {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });
        if (!upstreamResponse.ok) {
            console.error('Erro ao consultar a API do Metropolitano de Lisboa:', upstreamResponse.status);
            res.status(502).json({
                error: 'A API do Metropolitano de Lisboa devolveu uma resposta de erro.',
                upstreamStatus: upstreamResponse.status,
            });
            return;
        }
        const data = await upstreamResponse.json();
        res.json(data);
    }
    catch (error) {
        if (error instanceof MetropolitanoTokenError) {
            res.status(error.statusCode).json({
                error: error.message,
                ...(error.upstreamStatus === undefined ? {} : { upstreamStatus: error.upstreamStatus }),
            });
            return;
        }
        console.error('Não foi possível comunicar com a API do Metropolitano de Lisboa.');
        res.status(502).json({
            error: 'Não foi possível consultar a API do Metropolitano de Lisboa.',
        });
    }
};
