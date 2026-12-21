export async function fetchPage(
  url: string,
  signal: AbortSignal,
): Promise<unknown> {
  const response = await fetch(url, { cache: 'no-store', signal });
  if (!response.ok) {
    throw new Error('Failed to load the next page.', {
      cause: response.status,
    });
  }

  const data: unknown = await response.json();
  return data;
}
