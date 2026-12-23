const TOKEN_URL = process.env.BASE_URL + 'token';
const MAX_TOKEN_LIFETIME_SECONDS = 3600;

export class MetropolitanoTokenError extends Error {
  readonly statusCode: number;
  readonly upstreamStatus?: number;

  constructor(
    message: string,
    statusCode: number,
    upstreamStatus?: number,
  ) {
    super(message);
    this.name = 'MetropolitanoTokenError';
    this.statusCode = statusCode;
    this.upstreamStatus = upstreamStatus;
  }
}

let cachedToken: { value: string; expiresAt: number } | undefined;
let pendingToken: Promise<string> | undefined;

async function solicitarToken(): Promise<string> {
  const consumerKey = process.env.CONSUMER_KEY;
  const consumerSecret = process.env.CONSUMER_SECRET;

  if (!consumerKey || !consumerSecret) {
    throw new MetropolitanoTokenError(
      'As variáveis CONSUMER_KEY e CONSUMER_SECRET devem estar configuradas.',
      500,
    );
  }

  const requestedAt = Date.now();
  const credentials = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
  const tokenResponse = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
  });

  if (!tokenResponse.ok) {
    throw new MetropolitanoTokenError(
      'Não foi possível obter o token da API do Metropolitano de Lisboa.',
      502,
      tokenResponse.status,
    );
  }

  const tokenData: unknown = await tokenResponse.json();
  if (
    typeof tokenData !== 'object' ||
    tokenData === null ||
    !('access_token' in tokenData) ||
    typeof tokenData.access_token !== 'string' ||
    !tokenData.access_token
  ) {
    throw new MetropolitanoTokenError(
      'A API do Metropolitano de Lisboa devolveu um token inválido.',
      502,
    );
  }

  let lifetime = MAX_TOKEN_LIFETIME_SECONDS;
  if ('expires_in' in tokenData) {
    if (
      typeof tokenData.expires_in !== 'number' ||
      !Number.isFinite(tokenData.expires_in) ||
      tokenData.expires_in <= 0
    ) {
      throw new MetropolitanoTokenError(
        'A API do Metropolitano de Lisboa devolveu uma validade de token inválida.',
        502,
      );
    }
    lifetime = Math.min(lifetime, tokenData.expires_in);
  }

  const safetyMargin = Math.min(60, lifetime * 0.1);
  const expiresAt = requestedAt + (lifetime - safetyMargin) * 1000;
  if (expiresAt <= Date.now()) {
    throw new MetropolitanoTokenError(
      'O token da API do Metropolitano de Lisboa expirou antes de poder ser utilizado.',
      502,
    );
  }

  cachedToken = { value: tokenData.access_token, expiresAt };
  return cachedToken.value;
}

export function obterAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return Promise.resolve(cachedToken.value);
  }

  if (!pendingToken) {
    pendingToken = solicitarToken().finally(() => {
      pendingToken = undefined;
    });
  }
  return pendingToken;
}
