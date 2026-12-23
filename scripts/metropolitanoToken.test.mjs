import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';

const originalFetch = globalThis.fetch;
const originalNow = Date.now;
const originalKey = process.env.CONSUMER_KEY;
const originalSecret = process.env.CONSUMER_SECRET;
let now;
let moduleId = 0;

beforeEach(() => {
  now = originalNow();
  Date.now = () => now;
  process.env.CONSUMER_KEY = 'key';
  process.env.CONSUMER_SECRET = 'secret';
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  Date.now = originalNow;
  for (const [name, value] of [
    ['CONSUMER_KEY', originalKey],
    ['CONSUMER_SECRET', originalSecret],
  ]) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

async function novoServico() {
  moduleId += 1;
  return import(`../dist/services/metropolitanoToken.service.js?test=${moduleId}`);
}

test('reutiliza o token e renova um minuto antes dos 3600 segundos', async () => {
  const { obterAccessToken } = await novoServico();
  let calls = 0;
  globalThis.fetch = async () => Response.json({ access_token: `token-${++calls}` });

  assert.equal(await obterAccessToken(), 'token-1');
  now += 3539 * 1000;
  assert.equal(await obterAccessToken(), 'token-1');
  now += 1000;
  assert.equal(await obterAccessToken(), 'token-2');
  assert.equal(calls, 2);
});

test('respeita uma validade menor retornada pela API', async () => {
  const { obterAccessToken } = await novoServico();
  let calls = 0;
  globalThis.fetch = async () => Response.json({ access_token: `token-${++calls}`, expires_in: 10 });

  assert.equal(await obterAccessToken(), 'token-1');
  now += 8999;
  assert.equal(await obterAccessToken(), 'token-1');
  now += 1;
  assert.equal(await obterAccessToken(), 'token-2');
});

test('compartilha uma solicitação de token entre chamadas simultâneas', async () => {
  const { obterAccessToken } = await novoServico();
  let calls = 0;
  let responder;
  globalThis.fetch = () => {
    calls += 1;
    return new Promise((resolve) => { responder = resolve; });
  };

  const tokens = [obterAccessToken(), obterAccessToken(), obterAccessToken()];
  assert.equal(calls, 1);
  responder(Response.json({ access_token: 'compartilhado' }));
  assert.deepEqual(await Promise.all(tokens), Array(3).fill('compartilhado'));
});

test('permite nova tentativa depois de uma falha', async () => {
  const { obterAccessToken } = await novoServico();
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return calls === 1
      ? new Response(null, { status: 503 })
      : Response.json({ access_token: 'novo' });
  };

  await assert.rejects(obterAccessToken(), { upstreamStatus: 503 });
  assert.equal(await obterAccessToken(), 'novo');
  assert.equal(calls, 2);
});

test('rejeita validade inválida em vez de guardar o token', async () => {
  const { obterAccessToken } = await novoServico();
  globalThis.fetch = async () => Response.json({ access_token: 'token', expires_in: 0 });

  await assert.rejects(obterAccessToken(), /validade de token inválida/);
});
