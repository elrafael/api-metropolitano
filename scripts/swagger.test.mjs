import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import app from '../dist/app.js';

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    server.close();
    await once(server, 'close');
  }
});

test('a página inicial direciona para o Swagger UI e carrega seus recursos', async () => {
  const root = await fetch(baseUrl, { redirect: 'manual' });
  assert.equal(root.status, 302);
  assert.equal(root.headers.get('location'), '/api-docs/');

  const page = await fetch(`${baseUrl}/api-docs/`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /swagger-ui/);
  const initializer = await fetch(`${baseUrl}/api-docs/swagger-ui-init.js`);
  assert.equal(initializer.status, 200);
  assert.match(await initializer.text(), /\/tempoEspera\/Estacao\/todos/);
  const assets = await fetch(`${baseUrl}/api-docs/swagger-ui-bundle.js`);
  assert.equal(assets.status, 200);
});

test('a especificação descreve as rotas e parâmetros existentes', async () => {
  const response = await fetch(`${baseUrl}/openapi.json`);
  assert.equal(response.status, 200);
  const spec = await response.json();
  assert.equal(spec.openapi, '3.0.3');
  const paths = [
    '/tempoEspera/Estacao/todos',
    '/tempoEspera/Estacao/{id}',
    '/tempoEspera/Linha/{id}',
    '/infoEstacao/todos',
    '/infoEstacao/{id}',
    '/estadoLinha/todos',
    '/estadoLinha/linha/{id}',
    '/infoIntervalos/{linha}/{dia}',
    '/infoIntervalos/{linha}/{dia}/{hora}',
    '/infoDestinos/todos',
  ];
  assert.deepEqual(Object.keys(spec.paths).sort(), paths.sort());
  for (const [path, { get }] of Object.entries(spec.paths)) {
    const parameters = [...path.matchAll(/{([^}]+)}/g)].map((match) => match[1]);
    assert.deepEqual(get.parameters.map((item) => item.name), parameters);
    assert.ok(get.parameters.every((item) => item.in === 'path' && item.required));
    const route = path.replace(/{[^}]+}/g, 'example');
    const routeResponse = await fetch(`${baseUrl}${route}`, { method: 'OPTIONS' });
    assert.match(routeResponse.headers.get('allow') ?? '', /GET/);
  }
});
