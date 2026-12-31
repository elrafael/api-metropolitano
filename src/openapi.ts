const responses = {
  '200': {
    description: 'JSON returned by the Metropolitano de Lisboa API.',
    content: { 'application/json': { schema: {} } },
  },
  '500': { description: 'The API is not configured correctly.' },
  '502': { description: 'The Metropolitano de Lisboa API could not be queried.' },
};

const parameter = (name: string, description: string) => ({
  name,
  in: 'path',
  required: true,
  description,
  schema: { type: 'string' },
});

const stationId = parameter('id', 'Station identifier expected by the Metropolitano API.');
const lineId = parameter('id', 'Line identifier expected by the Metropolitano API.');
const line = parameter('linha', 'Line identifier expected by the Metropolitano API.');
const day = parameter('dia', 'Day expected by the Metropolitano API.');
const hour = parameter('hora', 'Hour expected by the Metropolitano API.');

const operation = (summary: string, tag: string, parameters: ReturnType<typeof parameter>[] = []) => ({
  get: { summary, tags: [tag], parameters, responses },
});

const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'API Metropolitano',
    version: '1.0.0',
    description: 'Local interface to the Metropolitano de Lisboa API.',
  },
  paths: {
    '/tempoEspera/Estacao/todos': operation('Waiting times for all stations', 'Waiting times'),
    '/tempoEspera/Estacao/{id}': operation('Waiting times for a station', 'Waiting times', [stationId]),
    '/tempoEspera/Linha/{id}': operation('Waiting times for a line', 'Waiting times', [lineId]),
    '/infoEstacao/todos': operation('Information for all stations', 'Stations'),
    '/infoEstacao/{id}': operation('Information for a station', 'Stations', [stationId]),
    '/estadoLinha/todos': operation('Service status for all lines', 'Line status'),
    '/estadoLinha/linha/{id}': operation('Service status for a line', 'Line status', [lineId]),
    '/infoIntervalos/{linha}/{dia}': operation('Service interval for a line and day', 'Intervals', [line, day]),
    '/infoIntervalos/{linha}/{dia}/{hora}': operation('Service interval for a line, day, and hour', 'Intervals', [line, day, hour]),
    '/infoDestinos/todos': operation('Destination information', 'Destinations'),
  },
};

export default openapi;
