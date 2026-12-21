export type ErrorPageProps =
  { status: 404; onRetry?: never } | { status: 500; onRetry: () => void };
