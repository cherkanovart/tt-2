import {
  JSON_PLACEHOLDER_HTTP_ERROR,
  JSON_PLACEHOLDER_ORIGIN,
  JSON_PLACEHOLDER_TIMEOUT_MS,
} from './constants';

export function requestJsonPlaceholder(
  path: string,
  init: Pick<RequestInit, 'method' | 'headers' | 'body' | 'next'> = {},
): Promise<Response> {
  return fetch(`${JSON_PLACEHOLDER_ORIGIN}${path}`, {
    ...init,
    cache: init.next?.revalidate === undefined ? 'no-store' : undefined,
    signal: AbortSignal.timeout(JSON_PLACEHOLDER_TIMEOUT_MS),
  });
}

export async function readJsonResponse(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new Error(JSON_PLACEHOLDER_HTTP_ERROR, { cause: response.status });
  }

  const data: unknown = await response.json();
  return data;
}
