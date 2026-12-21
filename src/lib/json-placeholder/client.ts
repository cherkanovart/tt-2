import {
  JSON_PLACEHOLDER_HTTP_ERROR,
  JSON_PLACEHOLDER_ORIGIN,
  JSON_PLACEHOLDER_TIMEOUT_MS,
} from './constants';

export function requestJsonPlaceholder(
  path: string,
  init: Pick<RequestInit, 'method' | 'headers' | 'body' | 'signal'> = {},
): Promise<Response> {
  const timeout = AbortSignal.timeout(JSON_PLACEHOLDER_TIMEOUT_MS);
  return fetch(`${JSON_PLACEHOLDER_ORIGIN}${path}`, {
    ...init,
    cache: 'no-store',
    signal: init.signal ? AbortSignal.any([init.signal, timeout]) : timeout,
  });
}

export async function readJsonResponse(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new Error(JSON_PLACEHOLDER_HTTP_ERROR, { cause: response.status });
  }

  const data: unknown = await response.json();
  return data;
}
