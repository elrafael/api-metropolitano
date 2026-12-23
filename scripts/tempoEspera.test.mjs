import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';

process.env.BASE_URL ??= 'https://api.metrolisboa.pt:8243/';

const {
  getEstacaoById,
  getEstacaoTodos,
  getLinhaById,
} = await import('../dist/controllers/tempoEspera.controller.js');
const { getInfoById } = await import('../dist/controllers/infoEstacao.controller.js');

const originalFetch = globalThis.fetch;
const originalKey = process.env.CONSUMER_KEY;
const originalSecret = process.env.CONSUMER_SECRET;
const originalNow = Date.now;
let now = originalNow();

beforeEach(() => {
  Date.now = () => now;
});

afterEach(() => {
  now += 3600 * 1000;
  Date.now = originalNow;
  globalThis.fetch = originalFetch;
  for (const [name, value] of [
    ['CONSUMER_KEY', originalKey],
    ['CONSUMER_SECRET', originalSecret],
  ]) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

function response() {
  return {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('obtém um access token e consulta os tempos de espera', async () => {
  process.env.CONSUMER_KEY = 'key';
  process.env.CONSUMER_SECRET = 'secret';
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options });
    return Response.json(requests.length === 1 ? { access_token: 'access-token' } : [{ estacao: 'A' }]);
  };
  const res = response();

  await getEstacaoTodos({}, res, () => {});

  assert.equal(requests.length, 2);
  assert.equal(requests[0].url, 'https://api.metrolisboa.pt:8243/token');
  assert.equal(requests[0].options.method, 'POST');
  assert.equal(requests[0].options.headers.Authorization, `Basic ${Buffer.from('key:secret').toString('base64')}`);
  assert.equal(requests[0].options.body.toString(), 'grant_type=client_credentials');
  assert.ok(requests[1].url.endsWith('estadoServicoML/1.0.1/tempoEspera/Estacao/todos'));
  assert.equal(requests[1].options.headers.Authorization, 'Bearer access-token');
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, [{ estacao: 'A' }]);
});

test('consulta informações de estação, estações e linhas pelo identificador', async () => {
  process.env.CONSUMER_KEY = 'key';
  process.env.CONSUMER_SECRET = 'secret';
  const requests = [];
  globalThis.fetch = async (url) => {
    if (url.endsWith('/token')) return Response.json({ access_token: 'access-token' });
    requests.push(url);
    return Response.json({});
  };

  await getEstacaoById({ params: { id: 'estacao-1' } }, response(), () => {});
  await getLinhaById({ params: { id: 'linha-1' } }, response(), () => {});
  await getInfoById({ params: { id: 'info-1' } }, response(), () => {});

  assert.ok(requests[0].endsWith('estadoServicoML/1.0.1/tempoEspera/Estacao/estacao-1'));
  assert.ok(requests[1].endsWith('estadoServicoML/1.0.1/tempoEspera/Linha/linha-1'));
  assert.ok(requests[2].endsWith('estadoServicoML/1.0.1/infoEstacao/info-1'));
});

test('rejeita credenciais ausentes sem consultar a API', async () => {
  delete process.env.CONSUMER_KEY;
  process.env.CONSUMER_SECRET = 'secret';
  globalThis.fetch = async () => assert.fail('fetch não deve ser chamado');
  const res = response();

  await getEstacaoTodos({}, res, () => {});

  assert.equal(res.statusCode, 500);
});

test('retorna erro quando a obtenção do token falha', async () => {
  process.env.CONSUMER_KEY = 'key';
  process.env.CONSUMER_SECRET = 'secret';
  globalThis.fetch = async () => new Response(null, { status: 401 });
  const res = response();

  await getEstacaoTodos({}, res, () => {});

  assert.equal(res.statusCode, 502);
  assert.equal(res.body.upstreamStatus, 401);
});

test('rejeita respostas sem access token', async () => {
  process.env.CONSUMER_KEY = 'key';
  process.env.CONSUMER_SECRET = 'secret';
  globalThis.fetch = async () => Response.json({ token: 'wrong-field' });
  const res = response();

  await getEstacaoTodos({}, res, () => {});

  assert.equal(res.statusCode, 502);
  assert.match(res.body.error, /token inválido/);
});

test('preserva o erro da consulta dos tempos de espera', async () => {
  process.env.CONSUMER_KEY = 'key';
  process.env.CONSUMER_SECRET = 'secret';
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return calls === 1
      ? Response.json({ access_token: 'access-token' })
      : new Response(null, { status: 503 });
  };
  const res = response();

  await getEstacaoTodos({}, res, () => {});

  assert.equal(res.statusCode, 502);
  assert.equal(res.body.upstreamStatus, 503);
});
